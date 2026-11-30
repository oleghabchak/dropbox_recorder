#!/usr/bin/env sh
# PreToolUse(Bash): refuses any shell command that names a secret-bearing file.
#
# The `permissions.deny` list in `.claude/settings.json` binds only the file tools. An agent reaching
# `.env` through `cat`, `sed`, `grep`, `cp` or a redirect is governed by Bash rules instead, and a
# prefix allowlist cannot enumerate every binary that can read a file — so the check has to look at
# the whole command line, which is what this hook gets.
set -eu

root="${CLAUDE_PROJECT_DIR:-$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)}"

. "$root/scripts/sensitive-patterns.sh"

command=$(node -e '
let raw = "";
process.stdin.on("data", (chunk) => { raw += chunk; });
process.stdin.on("end", () => {
	try {
		process.stdout.write(JSON.parse(raw).tool_input?.command ?? "");
	} catch {
		process.stdout.write("");
	}
});
')

if [ -n "$command" ] && printf '%s' "$command" | grep -Eq "$SENSITIVE_CMD_RE"; then
	cat <<'JSON'
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "This command names a secret-bearing file (.env, a key, a certificate, a service-account or credentials file) or dumps the process environment. Reading or editing those is blocked in this repo — ask the developer to make the change themselves, and never echo a secret into the transcript."
  }
}
JSON
	exit 0
fi

exit 0
