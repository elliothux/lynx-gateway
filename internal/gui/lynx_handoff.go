package gui

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"strings"
	"sync"
	"time"

	"github.com/yetone/magpie/internal/access"
	"github.com/yetone/magpie/internal/gateway"
)

const lynxAdminCookie = "lynx_gateway_admin"
const lynxPersonalCookie = "lynx_gateway_personal"
const lynxSessionAge = 30 * time.Minute

type lynxWebSession struct {
	admin   bool
	keyID   string
	expires time.Time
}

type lynxTicket struct {
	Mode   string `json:"mode"`
	Locale string `json:"locale"`
	UserID string `json:"userId"`
	Name   string `json:"name"`
}

func lynxWebServed(port, key, where string, box boxSignIn, page http.Handler) http.Handler {
	origin, redeem := os.Getenv("LYNX_HANDOFF_ORIGIN"), os.Getenv("LYNX_HANDOFF_REDEEM")
	if origin == "" || redeem == "" {
		return webServed(port, key, where, box, page)
	}
	client := &http.Client{Timeout: 5 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error {
		return http.ErrUseLastResponse
	}}
	var mu sync.Mutex
	sessions := make(map[string]lynxWebSession)
	sessionOf := func(r *http.Request, cookie string) lynxWebSession {
		c, err := r.Cookie(cookie)
		if err != nil {
			return lynxWebSession{}
		}
		mu.Lock()
		defer mu.Unlock()
		session := sessions[c.Value]
		if !time.Now().Before(session.expires) {
			delete(sessions, c.Value)
			return lynxWebSession{}
		}
		return session
	}
	isAdmin := func(r *http.Request) (string, string) {
		if sessionOf(r, lynxAdminCookie).admin {
			return "", ""
		}
		if box != nil {
			return box(r)
		}
		return "This browser has no active gateway console session.", "not signed in"
	}
	next := webServed(port, key, where, isAdmin, page)
	own := ownPageCheck()
	bridge := gateway.AllowGuard(gateway.ClientCertGuard(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		switch r.URL.Path {
		case "/_lynx/sign-in":
			if r.Method != http.MethodPost || r.Header.Get("Origin") != origin {
				http.Error(w, "Start gateway sign-in from Lynx Settings.", http.StatusForbidden)
				return
			}
			r.Body = http.MaxBytesReader(w, r.Body, 1024)
			code := r.PostFormValue("code")
			if len(code) != 64 {
				http.Error(w, "Invalid gateway sign-in.", http.StatusBadRequest)
				return
			}
			payload, _ := json.Marshal(map[string]string{"code": code})
			req, err := http.NewRequestWithContext(r.Context(), http.MethodPost, redeem, strings.NewReader(string(payload)))
			if err != nil {
				http.Error(w, "Gateway sign-in unavailable.", http.StatusServiceUnavailable)
				return
			}
			req.Header.Set("Authorization", "Bearer "+key)
			req.Header.Set("Content-Type", "application/json")
			response, err := client.Do(req)
			if err != nil {
				http.Error(w, "Gateway sign-in unavailable.", http.StatusServiceUnavailable)
				return
			}
			defer response.Body.Close()
			var ticket lynxTicket
			if response.StatusCode != http.StatusOK || json.NewDecoder(response.Body).Decode(&ticket) != nil {
				http.Error(w, "Sign-in expired. Open the gateway again from Lynx Settings.", http.StatusUnauthorized)
				return
			}
			var token [32]byte
			if _, err := rand.Read(token[:]); err != nil {
				http.Error(w, "Gateway sign-in unavailable.", http.StatusServiceUnavailable)
				return
			}
			id, session, destination := hex.EncodeToString(token[:]), lynxWebSession{expires: time.Now().Add(lynxSessionAge)}, "/"
			publicURL, cookie := WebURL(), lynxAdminCookie
			switch ticket.Mode {
			case "admin":
				session.admin = true
			case "personal":
				session.keyID, err = access.EnsureLynxEmployeeKey(ticket.UserID, ticket.Name)
				if err != nil {
					http.Error(w, "The employee gateway key is unavailable.", http.StatusForbidden)
					return
				}
				destination, publicURL, cookie = "/me", gateway.PublicURL(), lynxPersonalCookie
			default:
				http.Error(w, "Invalid gateway sign-in.", http.StatusBadRequest)
				return
			}
			mu.Lock()
			for existing, entry := range sessions {
				if !time.Now().Before(entry.expires) {
					delete(sessions, existing)
				}
			}
			if previous, err := r.Cookie(cookie); err == nil {
				delete(sessions, previous.Value)
			}
			sessions[id] = session
			mu.Unlock()
			http.SetCookie(w, &http.Cookie{Name: cookie, Value: id, Path: "/", HttpOnly: true, Secure: r.TLS != nil || strings.HasPrefix(publicURL, "https://"), SameSite: http.SameSiteLaxMode, MaxAge: int(lynxSessionAge / time.Second)})
			http.Redirect(w, r, destination+"?locale="+url.QueryEscape(ticket.Locale), http.StatusSeeOther)
		case "/_lynx/sign-out":
			if r.Method != http.MethodPost || own(r) != nil {
				http.Error(w, "Invalid gateway sign-out.", http.StatusForbidden)
				return
			}
			if c, err := r.Cookie(lynxPersonalCookie); err == nil {
				mu.Lock()
				delete(sessions, c.Value)
				mu.Unlock()
			}
			http.SetCookie(w, &http.Cookie{Name: lynxPersonalCookie, Path: "/", MaxAge: -1, HttpOnly: true, Secure: r.TLS != nil, SameSite: http.SameSiteLaxMode})
			w.WriteHeader(http.StatusNoContent)
		}
	})))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/_lynx/sign-in", "/_lynx/sign-out":
			bridge.ServeHTTP(w, r)
			return
		case "/v1/magpie/me":
			if r.Method == http.MethodGet && r.Header.Get("Authorization") == "" && r.Header.Get("X-Api-Key") == "" && own(r) == nil {
				if id := sessionOf(r, lynxPersonalCookie).keyID; id != "" {
					if secret, err := access.Update("copy-key", access.Change{Key: id}); err == nil {
						r.Header.Set("Authorization", "Bearer "+secret)
					}
				}
			}
		}
		next.ServeHTTP(w, r)
	})
}
