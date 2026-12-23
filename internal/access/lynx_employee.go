package access

import (
	"encoding/hex"
	"errors"
	"strings"
)

const lynxEmployeeKeyPrefix = "lynx-user-"

// EnsureLynxEmployeeKey provisions one native caller key per Lynx user.
func EnsureLynxEmployeeKey(userID, name string) (string, error) {
	if len(userID) != 36 {
		return "", errors.New("invalid employee ID")
	}
	if raw, err := hex.DecodeString(strings.ReplaceAll(userID, "-", "")); err != nil || len(raw) != 16 {
		return "", errors.New("invalid employee ID")
	}
	id := lynxEmployeeKeyPrefix + userID
	mu.Lock()
	defer mu.Unlock()
	keys, err := load()
	if err != nil {
		return "", err
	}
	for _, key := range keys {
		if key.ID == id {
			if key.Off {
				return "", errors.New("employee key is disabled")
			}
			return id, nil
		}
	}
	token, err := random(24)
	if err != nil {
		return "", err
	}
	keys = append(keys, Key{ID: id, Name: "Lynx · " + name, Secret: Prefix + token, Models: []string{"*/*"}, MCP: []string{NoMCP}})
	return id, save(keys)
}
