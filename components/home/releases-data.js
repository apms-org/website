// Real releases from github.com/apms-org/{gui,cli,extension}/releases, pre-releases left out.
// `tag` is the GitHub tag when it is not "v" + version.

export const PRODUCTS = [
  { id: "gui", name: "Desktop app", short: "GUI", icon: "monitor", repo: "apms-org/gui", blurb: "macOS, Windows and Linux" },
  { id: "cli", name: "pm", short: "CLI", icon: "terminal", repo: "apms-org/cli", blurb: "The engine and the command line" },
  { id: "extension", name: "Browser extension", short: "Extension", icon: "globe", repo: "apms-org/extension", blurb: "Chrome, Firefox and more" }
];

export const TYPES = [
  { id: "new", label: "New", tone: "success" },
  { id: "improved", label: "Improved", tone: "accent" },
  { id: "fixed", label: "Fixed", tone: "warning" },
  { id: "security", label: "Security", tone: "danger" }
];

export const RELEASES = {
  gui: [
    {
      version: "12.0.0", date: "2026-12-27", kind: "major",
      title: "APM Desktop 12",
      summary: "The first release of the APM desktop app for macOS, Windows and Linux, built on the pm 12 vault engine so the app, CLI and browser extension share one encrypted vault.",
      changes: [
        { type: "new", text: "Native installers for macOS (Apple silicon and Intel .dmg), Windows (x64 and ARM64 setup.exe) and Linux (.deb, AppImage and .tar.gz), plus Homebrew, apt and the AUR." },
        { type: "new", text: "Three-pane vault window with Spaces, All items, Favorites, Authenticator, Vault, Watchtower, History with undo, Trash, Quick Look and a ⌘K command menu." },
        { type: "new", text: "Over 25 item types, including richer logins (multiple websites, embedded 2FA key, custom fields, passkeys and site logos) and Identity items." },
        { type: "new", text: "Inline Touch ID inside the unlock button, arming automatically when the window is focused.", tag: "macOS" },
        { type: "new", text: "Vault for encrypted photos, videos, audio and documents, with a full-window viewer, streaming media player, optional Vault lock and per-file passwords." },
        { type: "new", text: "Watchtower with a 0–100 vault score, prioritized fixes, setup checks, per-item trust scores and an unusual activity feed." },
        { type: "new", text: "Three-step import review for 1Password, Bitwarden, KeePass/KeePassXC, FIDO Credential Exchange, browser CSVs and otpauth links, plus encrypted export." },
        { type: "new", text: "Browser extension pairing and loopback bridge for Chrome, Edge, Brave, Arc, Vivaldi, Chromium and Firefox." },
        { type: "new", text: "AI assistant setup and system-wide approval prompts over MCP. Approve every add, edit or delete with Touch ID or Space." },
        { type: "new", text: "Optional APM Sync, off by default: end-to-end encrypted cloud sync with 4-word or QR device approval and native sign-in notifications." },
        { type: "new", text: "Searchable, customizable keyboard shortcuts and ten built-in light and dark themes." },
        { type: "security", text: "Standard, Hardened and Paranoid Argon2id encryption profiles with AES-256-GCM or XChaCha20-Poly1305, shared auto-lock timers, escalating wrong-password waits, recovery methods and security email notices." }
      ]
    }
  ],
  cli: [
    {
      version: "12.0.0", date: "2026-12-23", kind: "major",
      title: "APM 12",
      summary: "The engine behind the new desktop app and browser extension, with sync, a file vault and Watchtower.",
      changes: [
        { type: "new", text: "APM Sync: optional end-to-end encrypted sync across your devices." },
        { type: "new", text: "Vault for photos, videos, audio and documents, with pm vault." },
        { type: "new", text: "Browser extension support with pm extension, including passkeys." },
        { type: "new", text: "pm watchtower scores your vault and lists what to fix." },
        { type: "new", text: "Approve every change an AI assistant makes, and add assistants with pm mcp add." },
        { type: "new", text: "New import and export, including 1Password, Bitwarden, KeePass and passkeys." },
        { type: "new", text: "Prebuilt packages on Homebrew (brew install aaravmaloo/tap/pm), apt (sudo apt install pm) and the AUR (pm-bin)." },
        { type: "improved", text: "Wrong master passwords add a wait instead of locking the vault." },
        { type: "security", text: "The decoy vault and the mail login built into pm are gone." },
        { type: "improved", text: "Breaking: plugins, password policies, pm health, pm trust and the old cloud sync were removed." }
      ]
    },
    {
      version: "11.2.0", date: "2026-08-05", kind: "minor",
      title: "A new note editor",
      summary: "The note editor is rebuilt as a full-screen terminal editor, replacing the old single-line input loop.",
      changes: [
        { type: "new", text: "A full-screen note editor with line numbers, soft word wrap and smooth scrolling, without the old full-screen flicker." },
        { type: "new", text: "A header with the note name and space, and a status bar with line, column, character and word counts and an unsaved-changes marker." },
        { type: "new", text: "Undo and redo with Ctrl+Z and Ctrl+Y, which put the cursor back where the edit happened." },
        { type: "new", text: "Standard editing keys: Home and End, Ctrl+A and Ctrl+E, delete to start or end of line, delete word, transpose, word case with Alt+U, Alt+L and Alt+C, and paste with Ctrl+V." },
        { type: "improved", text: "Esc or Ctrl+C with unsaved changes asks before discarding instead of throwing the note away." },
        { type: "improved", text: "Piped and scripted input still works: plain line input until an empty line." },
        { type: "improved", text: "The old autocorrect and automatic bracket pairing are gone, so nothing rewrites words while you type." },
        { type: "fixed", text: "The CLI smoke tests build the whole package instead of only main.go." }
      ]
    },
    {
      version: "11.1.0", date: "2026-07-30", kind: "minor",
      title: "Encryption fixes",
      summary: "A security release that fixes several problems in vault encryption and recovery, and removes the autofill system.",
      changes: [
        { type: "security", text: "Recovery key encryption used an all-zero AES-GCM nonce. It now uses a random nonce; older vaults still open." },
        { type: "security", text: "The master key slot used an all-zero nonce, so every save produced the same encrypted slot. Each save now gets a unique nonce." },
        { type: "security", text: "History signatures were keyed with the vault salt, which is public. They now use a key derived from your master password." },
        { type: "security", text: "Recovery keys are derived with Argon2id instead of a single SHA-256, and the stored recovery hash uses HMAC-SHA256." },
        { type: "security", text: "Standalone encrypt and decrypt now add an HMAC, matching the vault format." },
        { type: "security", text: "Wiping secrets from memory could be optimised away by the compiler, and string zeroing only cleared a copy. Both now clear the real memory." },
        { type: "fixed", text: "Errors in recovery key setup were ignored and an invalid key could crash pm." },
        { type: "fixed", text: "Corrupted data could decrypt to garbage instead of returning an error." },
        { type: "fixed", text: "Vaults opened with the recovery key lost their crypto profile, so a later save could use the wrong settings." },
        { type: "fixed", text: "Importing JSON with the wrong password gave a confusing parse error instead of a decryption error." },
        { type: "fixed", text: "A corrupted session key was silently replaced, which broke every open session. pm now reports the bad key file." },
        { type: "fixed", text: "Background cleanup left orphan shell processes behind after a crash.", tag: "macOS and Linux" },
        { type: "fixed", text: "The MCP server ignored several errors, including malformed arguments and a failed random key, and left temp files on disk. Temp files are now removed after five minutes." },
        { type: "improved", text: "Removed the autofill daemon, the autocomplete commands and the Gmail one-time code reader." }
      ]
    },
    {
      version: "11.0.0", date: "2026-07-28", kind: "major",
      title: "Touch ID, cleanup and lgit",
      summary: "A release that declutters pm: FaceID, vocab, brutetest and audit are removed, and Touch ID, vault cleanup and lgit are added.",
      changes: [
        { type: "new", text: "Unlock with Touch ID.", tag: "macOS" },
        { type: "new", text: "pm cleanup finds unused, deprecated and unrecognised sections in your vault and removes them after asking." },
        { type: "new", text: "When a vault fails to open because it is outdated or has unrecognised entries, pm offers to fix it." },
        { type: "new", text: "pm lgit replaces audit: a git-style history with tree, log, status, show, verify, checkout, undo, squash and prune." },
        { type: "new", text: "pm logs shows vault history, audit events and lgit commits, each marked verified or unverified." },
        { type: "security", text: "History entries are chained and signed, and pm lgit verify checks the whole chain." },
        { type: "improved", text: "Removed the FaceID framework in favour of the operating system's own biometrics." },
        { type: "improved", text: "Removed the vocab, brutetest and audit commands." }
      ]
    },
    {
      version: "10.1.1", date: "2026-04-24", kind: "patch",
      title: "Arrow keys in pm get",
      summary: "A fix for list navigation on Windows terminals.",
      changes: [
        { type: "fixed", text: "Up and down arrows did not work in pm get in PowerShell.", tag: "Windows" },
        { type: "improved", text: "pm get accepts both ESC [ and ESC O arrow key sequences." }
      ]
    },
    {
      version: "10.1.0", date: "2026-04-14", kind: "minor",
      title: "inject, cloud diff and XChaCha20",
      summary: "Adds secret injection for shells, merging cloud changes across devices, a second cipher and FaceID unlock.",
      changes: [
        { type: "new", text: "pm inject reads a .apminject file and sets your secrets as environment variables in the shell, replacing .env files." },
        { type: "new", text: "pm cloud diff compares the cloud vault with your local one and lets you abort, merge everything or merge selected changes." },
        { type: "new", text: "Vaults can be encrypted with XChaCha20-Poly1305." },
        { type: "new", text: "Unlock with FaceID using a local model. Builds need the faceid tag and OpenCV." },
        { type: "new", text: "pm autocomplete mail fills one-time codes from Gmail with Ctrl+Shift+P." },
        { type: "improved", text: "pm autocomplete no longer needs the vault to be unlocked." },
        { type: "fixed", text: "pm autocomplete autostart." }
      ]
    },
    {
      version: "10.0.0", date: "2026-03-11", kind: "major",
      title: "Autofill, recovery and .apmignore",
      summary: "pm moves from storing secrets to automating with them: system autofill, layered account recovery, sync filtering and plugin permissions.",
      changes: [
        { type: "new", text: "A system autofill daemon with a global hotkey, Ctrl+Shift+L by default, that types credentials without the clipboard.", tag: "Windows" },
        { type: "new", text: "pm autocomplete controls autostart, start, stop, status and popup hints for the daemon." },
        { type: "new", text: "Link TOTP entries to domains for better one-time code matching." },
        { type: "new", text: "Account recovery with email tokens, recovery keys, WebAuthn passkeys, one-time recovery codes and quorum recovery with trustee shares." },
        { type: "new", text: ".apmignore keeps spaces, entries or vocabulary out of cloud uploads, per provider." },
        { type: "new", text: "Plugin Access Control: plugins declare permissions, pm enforces them at runtime and pm plugins access lets you turn them off." },
        { type: "new", text: "A vocabulary index for secure notes with aliases, ranking and reindexing." },
        { type: "security", text: "The autofill daemon talks over loopback with a token and only runs while the vault is unlocked." }
      ]
    },
    {
      version: "9.1.0", date: "2026-02-23", kind: "minor", tag: "v9.1-release",
      title: "MCP setup removed",
      summary: "A small release.",
      changes: [
        { type: "improved", text: "Removed pm mcp setup and the apm_install tool for the MCP agent." }
      ]
    },
    {
      version: "9.0.0", date: "2026-02-21", kind: "major",
      title: "MCP, more clouds and recovery",
      summary: "A large expansion of pm: an MCP server for AI agents, GitHub and Dropbox sync, account recovery and spaces.",
      changes: [
        { type: "new", text: "pm mcp serve, with config, token, list and revoke for agent access." },
        { type: "new", text: "Cloud sync with GitHub and Dropbox alongside Google Drive, using your own account for Drive and Dropbox." },
        { type: "new", text: "pm auth for account recovery: email, alerts, level, recover, reset and change." },
        { type: "new", text: "pm init all sets up the vault and cloud sync in one step." },
        { type: "new", text: "pm update updates pm in place." },
        { type: "new", text: "Spaces split one vault into separate areas." },
        { type: "new", text: "Store audio, video and photo files." },
        { type: "new", text: "pm plugins search and pm plugins local." },
        { type: "improved", text: "pm profile now manages security profiles, and the old namespace commands moved to pm space." },
        { type: "improved", text: "Set the vault location with APM_VAULT_PATH." },
        { type: "improved", text: "pm-team get takes an optional query, and pm-team health is new." },
        { type: "improved", text: "Removed adup, scan, sec_profile, vsettings, del and plugins push." }
      ]
    },
    {
      version: "8.1.0", date: "2026-01-23", kind: "minor", tag: "v8.1",
      title: "Automatic lock",
      summary: "The vault locks itself after inactivity or a fixed time.",
      changes: [
        { type: "security", text: "The vault locks after 15 minutes of inactivity or after 1 hour, both configurable." }
      ]
    },
    {
      version: "8.0.0", date: "2026-01-21", kind: "major", tag: "v8",
      title: "Policies and security profiles",
      summary: "Adds a policy engine, custom Argon2id profiles, namespaces, a setup wizard and 22 secret categories.",
      changes: [
        { type: "new", text: "A YAML policy engine for password rules, managed with pm policy." },
        { type: "new", text: "Custom security profiles with your own Argon2id memory, iterations and parallelism." },
        { type: "new", text: "Profiles keep work, personal and project secrets apart in one vault." },
        { type: "new", text: "pm setup walks through vault creation, cloud sync and profiles." },
        { type: "new", text: "Plugins can install from a marketplace and add their own commands." },
        { type: "new", text: "22 secret categories, including Kubernetes secrets, Docker registries, CI/CD secrets, API keys, licences, medical records, IDs and travel documents." },
        { type: "improved", text: "unlock, lock and readonly are top-level commands again." },
        { type: "improved", text: "pm-team keeps sessions across shells and reads passwords from piped input." },
        { type: "security", text: "Saves are atomic, so a crash or power loss cannot corrupt the vault." }
      ]
    },
    {
      version: "7.0.0", date: "2026-01-11", kind: "major",
      title: "pm-team",
      summary: "A separate team binary with roles, departments and a hash-chained audit trail.",
      changes: [
        { type: "new", text: "pm-team, a standalone multi-user vault with five roles and per-department isolation." },
        { type: "new", text: "21 team commands, including user and department management, shared credentials, TOTP and an audit viewer." },
        { type: "new", text: "Google Drive sync no longer needs credentials.json or token.json, and you can pick your own retrieval key." },
        { type: "new", text: "pm cloud reset clears local sync state without touching the remote file." },
        { type: "security", text: "Department keys are wrapped on the client, and TOTP follows RFC 6238." },
        { type: "improved", text: "unlock, readonly, lock, completion and help moved under pm mode." },
        { type: "improved", text: "Removed pm cloud list." }
      ]
    },
    {
      version: "6.0.0", date: "2026-01-07", kind: "major", tag: "v6",
      title: "Better get and edit",
      summary: "Reworks how you find and edit entries.",
      changes: [
        { type: "new", text: "pm get with no arguments opens a category menu." },
        { type: "improved", text: "pm get only fuzzy searches when you pass a query, and opens a single match straight away." },
        { type: "improved", text: "pm edit picks the secret type from a menu and can edit every field, including tokens, SSH keys, Wi-Fi, recovery codes and notes." },
        { type: "improved", text: "Copying is immediate again: the blocking clipboard auto-clear is removed." },
        { type: "new", text: "pm info is back, showing version, install folder and support details." }
      ]
    },
    {
      version: "5.0.0", date: "2026-01-06", kind: "major", tag: "v5-stable",
      title: "More than passwords",
      summary: "pm grows from a password and TOTP store into a secrets manager.",
      changes: [
        { type: "new", text: "Store personal access tokens for GitHub, GitLab, PyPI and others." },
        { type: "improved", text: "Green success and red error messages." },
        { type: "improved", text: "add and edit guide you through each secret type." },
        { type: "fixed", text: "TOTP secrets with spaces failed with Invalid Secret. Secrets are now cleaned up and uppercased." },
        { type: "fixed", text: "The CLI could hang waiting for a second key press." },
        { type: "fixed", text: "Better errors when unlocking fails." }
      ]
    },
    {
      version: "4.0.0", date: "2026-01-04", kind: "major", tag: "v4",
      title: "Command overhaul",
      summary: "A new command structure, new secret types and vault modes.",
      changes: [
        { type: "new", text: "Store SSH keys, tokens, Wi-Fi passwords and recovery codes." },
        { type: "new", text: "pm edit, pm info and pm vhistory." },
        { type: "new", text: "Lock, open and compromise modes. Compromise deletes the vault and its traces." },
        { type: "improved", text: "Every command has help with -h." },
        { type: "security", text: "Layered encryption." }
      ]
    },
    {
      version: "2.0.0", date: "2026-01-03", kind: "major", tag: "v2",
      title: "TOTP and import",
      summary: "Adds TOTP and moving data in and out of pm.",
      changes: [
        { type: "new", text: "TOTP codes from a secret." },
        { type: "new", text: "Import from and export to other password managers." },
        { type: "improved", text: "Documented the encryption and security standards pm uses." }
      ]
    },
    {
      version: "1.0.0", date: "2025-12-21", kind: "major",
      title: "First release",
      summary: "The first release of apm, a small command-line password manager.",
      changes: [
        { type: "new", text: "Add and remove passwords, encrypted locally. Nothing leaves your computer." },
        { type: "new", text: "sudo mode for temporary password-less access." },
        { type: "new", text: "A Windows build. macOS and Linux build from source." }
      ]
    }
  ],
  extension: [
    {
      version: "12.0.0", date: "2026-12-23", kind: "major",
      title: "Browser extension",
      firefox: "https://addons.mozilla.org/en-US/firefox/addon/apm-password-manager/",
      summary: "The first release of the browser extension. It works with APM 12, through the desktop app or pm.",
      changes: [
        { type: "new", text: "Works in Chrome, Edge, Brave, Arc, Vivaldi and Chromium 116 or later, and in Firefox 128 or later." },
        { type: "new", text: "Fill logins and one-time codes from a menu under the field or from the right-click menu." },
        { type: "new", text: "Create passkeys and sign in with them. The keys stay in your vault." },
        { type: "new", text: "Save or update a login after you sign in." },
        { type: "new", text: "A toolbar popup with your whole vault, live one-time codes and the password generator." },
        { type: "new", text: "Pair with the desktop app or pm by matching a code, with no token to paste." },
        { type: "security", text: "The extension never reads the vault file and never holds your master password." }
      ]
    }
  ]
};
