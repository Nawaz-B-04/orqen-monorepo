# Stitch MCP setup status

Current status: connected. After the owner updated the environment, Codex's native Stitch list_projects tool succeeded. The owner subsequently authorized draft design generation. The original 401 diagnostics below are historical and no longer describe current access. No credential values were printed or committed.

Configured on 2026-12-20 following the owner's explicit setup request.

## Installed configuration

The user's private Codex config (~/.codex/config.toml) now contains a Stitch remote connection to https://stitch.googleapis.com/mcp, a 300-second tool timeout and an environment-header mapping from X-Goog-Api-Key to STITCH_API_KEY. Project-deletion tool names are disabled. The config contains the variable name, not its value. No repository MCP config, SDK, proxy, CLI or skill package was installed.

Codex `mcp get stitch --json` was parsed with output restricted to name, enabled flag, endpoint and credential-variable name. It confirmed the saved connection is enabled and correctly mapped.

## Verification result

- STITCH_API_KEY exists in the current agent process; its value was neither displayed nor saved.
- The variable was absent from Windows user-level environment storage at inspection time. How it was supplied to the current process is not established.
- MCP initialization and tool discovery succeeded, returning the documented 18-tool V1-style catalog (including list_projects, generate_screen_from_text and generate_variants).
- Read-only tools/call for list_projects returned HTTP 401, including on a second diagnostic request. No usable structured error explanation was returned. Tool discovery alone does not demonstrate authenticated account access.
- No project contents were displayed. No projects, screens or design systems were created/changed; no generation or uploads occurred.
- These were direct protocol checks, not a successful Stitch tool invocation inside this already-running Codex session. This session does not currently expose Stitch tools.

At the initial check, configuration was complete but account access was blocked. A subsequent native-tool verification succeeded after the environment update, resolving that blocker.

## Next private credential step

Check that the credential supplied as STITCH_API_KEY was created in Stitch Settings → API Keys, rather than another Google service. Replace/revoke it there if necessary. Supply the correct value privately to the environment of the Codex process, then restart the relevant Codex client so it loads both configuration and environment. Do not send the key through chat or put it in the repository, frontend .env, NEXT_PUBLIC variables, command arguments or logs.

A Windows user environment variable can persist across launches but is plaintext local credential storage, not an encrypted vault. Prefer an approved secret-store/process-injection mechanism where available. Updating an unrelated terminal environment does not update an already-running IDE/app process. For a session-only CLI launch, use a private secure prompt to populate the launcher's process environment and launch Codex from that same process.

After replacement/restart, first verify tool discovery and list_projects without printing project data. Confirm authorization before any design generation or remote writes. If 401 persists, investigate Stitch account/key access and current authentication guidance; do not automatically change to OAuth or repeatedly retry generation.

## References

- [Google Stitch Codex setup](https://github.com/google-labs-code/stitch-skills#prerequisites)
- [Codex MCP configuration](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)
- [Our design workflow and approval boundaries](DESIGN-WORKFLOW.md)
