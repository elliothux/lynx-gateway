package buildflags

// BootMap exposes compile-time feature switches to the web UI bootstrap.
func BootMap() map[string]bool {
	return map[string]bool{
		"library":            Library,
		"partners":           Partners,
		"sessions":           Sessions,
		"pluginRankings":     PluginRankings,
		"telemetry":          Telemetry,
		"chinaMirrorDefault": ChinaMirrorDefault,
		"forceGatewayMode":   ForceGatewayMode,
		"keepAwake":          KeepAwake,
		"forceDefaultWindow": ForceDefaultWindow,
	}
}
