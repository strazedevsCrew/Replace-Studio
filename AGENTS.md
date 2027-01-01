# Prgrammer release workflow

## UI style

Use the bundled freestanding icons in icons-chat/ for assistant emojis and activity feedback in both chats. Keep GitHub, checks and completion states consistent through chat-icons.js. Preserve code and user input verbatim.

German UI and release texts must use correct German spelling with ä, ö, ü, Ä, Ö, Ü, ß and „German quotation marks“. Save text files explicitly as UTF-8. Never pass non-ASCII source text through a Windows PowerShell native-command pipe with its default encoding; use UTF-8 files or Unicode-safe editing tools. Check changed German texts for replacement characters and corrupted question marks before publishing.

Cards, dialogs, popovers, tooltips, and context menus must have no outer border. Keep this consistent for new surfaces; preserve internal separators and keyboard focus indicators.

## Codex freshness check for every update

Before every application update, including small UI fixes, check current Codex releases and configuration changes. This is a standing user requirement; do not rely on knowledge from a previous release.

- Read the current official OpenAI Codex changelog, CLI documentation, and configuration reference: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, and https://developers.openai.com/codex/config-reference. Follow official redirects. Review new stable features, renamed/deprecated settings, supported models, reasoning levels, permissions, CLI flags, JSON events, and app-server protocol changes relevant to this app.
- Determine the installed CLI version with `codex.cmd --version` on Windows (`codex --version` elsewhere), and compare it with the stable npm release using `npm.cmd view @openai/codex dist-tags --json`. Programmer uses the separately installed CLI from PATH; changing `package-lock.json` or publishing an installer does not update that CLI. Check the actual installation method before upgrading it, and use the official supported update method when an upgrade is needed. Do not replace a newer/prerelease installation with an older stable version automatically.
- Inspect the actual integration in `main.js`, `preload.js`, and `renderer.js`. Apply relevant compatible updates to the app's settings and integration, and verify the affected behavior against the installed CLI. New options must be supported by the selected model and client. Preserve user-selected settings and custom models; do not enable every experimental feature or overwrite the user's global Codex configuration.
- Record the check date, installed and latest stable CLI versions, consulted official sources, relevant findings, changes made, and verification results in `CODEX-CHECK.md` for each application release. Explain intentional deferrals. If network access, installation, or verification fails, record and report the concrete blocker; never mark an unperformed check as successful.
- Complete this check before running `Publish-Update.ps1`. Mention user-visible Codex improvements in that version's German release notes. Do not claim that an app update also updates Codex on other computers unless the installer actually does so.
- Explicitly compare the current official model catalog at https://learn.chatgpt.com/docs/models with the renderer model picker on every release. Add newly supported models with their exact official IDs and preserve saved/custom selections. `Publish-Update.ps1` enforces this with `check-model-freshness.cjs`; never bypass a failed check or reuse a previous check when the network is unavailable. If the official page format changes, review it and update the parser and regression tests.

## Publishing

Always commit and push completed project changes, including relevant tests and documentation, to GitHub (origin/main). Exclude credentials, local logs, screenshots from diagnostics and temporary files. Verify the remote commit. For application releases, push the matching versioned source before creating the release tag. Run Publish-Update.ps1 with -BuildOnly first, commit and push the verified version, then run it with -UseExistingBuild to publish. Verify the public release assets and provide the GitHub download link. A local build alone is incomplete.

For every application update, update `release-notes.json` before publishing: set `version` to the upcoming patch version, use the release date (`YYYY-MM-DD`), and describe the actual user-visible changes in German in `title`, `intro`, and `sections` (each with `title` and `text`). The app shows these notes once per installed version. Never reuse the previous release's notes. `Publish-Update.ps1` validates the notes for the app only. Keep the GitHub release description empty and use the version tag as the title.

After completing a requested code change, publish a new Windows patch update with `Publish-Update.ps1` and give the user the direct installer download link. The user has already authorized this recurring release step. Run the release script only after verifying the change and only when the application code or bundled assets changed. Do not create an empty release for documentation-only changes.

On this Windows setup, invoke the script with `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Publish-Update.ps1`. It increments the patch version, builds the installer, checks its hash against `latest.yml`, uploads the installer, `latest.yml`, and the blockmap, then publishes the GitHub release. Use `-UseExistingBuild` only for a previously built version that has not yet been published. Do not edit or reuse an existing release tag for a different installer.

If publication fails, report the local installer and the concrete blocker. Never claim that the app can download an update until the GitHub release and all three files are publicly visible.

## Electron diagnostic runs

Use Node for syntax checks. Run each new isolated Electron GUI check with `node run-electron-diagnostic.cjs <script>`. This launcher uses the project Electron executable with `ELECTRON_RUN_AS_NODE` unset, guards stdout and stderr, reports startup and runtime errors on stderr, and enforces a 30-second timeout. Use an isolated user-data directory and quit Electron when the check finishes. Never leave diagnostic windows or native error dialogs open. Never reuse temporary test scripts from earlier changes.
