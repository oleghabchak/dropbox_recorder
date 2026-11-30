#!/usr/bin/env sh
# The one list of what counts as a secret-bearing file. Sourced by `.husky/pre-commit` (staged paths)
# and `.claude/hooks/block-secret-file-access.sh` (agent shell commands), so a new kind of secret is
# added once and both checks learn it.
#
# Two regexes rather than one, because the inputs differ. A staged path is the whole string and can be
# anchored; a shell command mentions the file somewhere inside a longer line, so the command form is
# deliberately greedier — over-blocking a command costs one rephrase, under-blocking costs a leaked
# credential.

SENSITIVE_PATH_RE='(^|/)\.env($|\.)|(^|/)secrets\.json$|firebase-admin.*\.json$|service-account.*\.json$|aws-credentials|(^|/)id_rsa|\.pem$|\.p12$|\.jks$|\.keystore$|\.key$'

# `printenv` and a bare `env` are in here because they dump the same values the files hold — reading
# `.env` and reading the process environment it was loaded into are the same disclosure.
SENSITIVE_CMD_RE='(^|[^[:alnum:]_.-])\.env|secrets\.json|firebase-admin|service-account|aws-credentials|id_rsa|\.(pem|p12|jks|keystore|key)([^[:alnum:]]|$)|(^|[;&|[:space:]])(printenv|env)([[:space:]]*$|[[:space:]]+[-|>])'
