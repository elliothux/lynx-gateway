package access

import "testing"

func TestLynxEmployeeKeyKeepsIdentityAndRevocation(t *testing.T) {
	t.Setenv("XDG_CONFIG_HOME", t.TempDir())
	const user = "80561276-70bb-4b5d-b8d9-8459d8d57a76"
	id, err := EnsureLynxEmployeeKey(user, "Employee")
	if err != nil {
		t.Fatal(err)
	}
	secret, err := Update("copy-key", Change{Key: id})
	if err != nil {
		t.Fatal(err)
	}
	who, ok := Authenticate(secret)
	if !ok || who.KeyID != id || !who.Restricted() || !ModelAllowed(who.Models, "deepseek/flash") {
		t.Fatal("employee key has the wrong identity or model scope")
	}
	rotated, err := Update("rotate-key", Change{Key: id})
	if err != nil || rotated == secret {
		t.Fatal("employee key did not rotate", err)
	}
	if again, err := EnsureLynxEmployeeKey(user, "Employee"); err != nil || again != id {
		t.Fatal("rotation lost the native key identity", err)
	}
	if _, err := Update("remove-key", Change{Key: id}); err != nil {
		t.Fatal(err)
	}
	if _, err := EnsureLynxEmployeeKey(user, "Employee"); err == nil {
		t.Fatal("revoked employee key was recreated")
	}
	if keys, err := List(); err != nil || len(keys) != 0 {
		t.Fatal("removed employee key is still in the visible list", err)
	}
}
