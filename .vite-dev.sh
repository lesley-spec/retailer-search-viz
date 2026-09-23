#!/usr/bin/env bash
# Durable Vite start for Datalab-AI — survives Cursor agent shell teardown.
#
# Agents:
#   - Prefer this script (or equivalent start_new_session / nohup detach),
#     not `npm run dev` inside an agent background shell.
#   - Do not casually pkill Vite. Only start if port 5173 is free —
#     unless the user asked to pick up vite.config changes, then use:
#       .vite-dev.sh --restart
set -euo pipefail
cd "$(dirname "$0")"
PORT=5173
LOG=/tmp/datalab-vite.log
PIDFILE=/tmp/datalab-vite.pid
RESTART=0
if [[ "${1:-}" == "--restart" ]]; then
  RESTART=1
fi

stop_listener() {
  local pids
  pids=$(lsof -nP -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null || true)
  if [[ -z "$pids" ]]; then
    return 0
  fi
  echo "Stopping listener(s) on :$PORT — $pids"
  # shellcheck disable=SC2086
  kill $pids 2>/dev/null || true
  local i
  for i in 1 2 3 4 5 6 7 8 9 10; do
    if ! lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
      echo "Port $PORT free"
      return 0
    fi
    sleep 0.3
  done
  pids=$(lsof -nP -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null || true)
  if [[ -n "$pids" ]]; then
    echo "Force-stopping :$PORT — $pids"
    # shellcheck disable=SC2086
    kill -9 $pids 2>/dev/null || true
    sleep 0.3
  fi
}

if [[ "$RESTART" -eq 1 ]]; then
  stop_listener
elif lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Vite already listening on :$PORT — leaving it alone."
  # Prefer IPv4 so a [::1]-only bind does not look healthy.
  curl -4 -s -o /dev/null -w "HTTP %{http_code} http://127.0.0.1:$PORT/Datalab-AI/\n" \
    "http://127.0.0.1:$PORT/Datalab-AI/" || true
  exit 0
fi

python3 - <<PY
import os, subprocess, time, urllib.request
cwd = os.getcwd()
log = open("$LOG", "w")
proc = subprocess.Popen(
    ["npm", "run", "dev"],
    cwd=cwd,
    stdout=log,
    stderr=subprocess.STDOUT,
    stdin=subprocess.DEVNULL,
    start_new_session=True,
    close_fds=True,
)
open("$PIDFILE", "w").write(str(proc.pid))
print(f"Started Vite (npm pid {proc.pid}). Log: $LOG")
for _ in range(40):
    time.sleep(0.25)
    try:
        # Probe IPv4 explicitly — localhost can resolve to [::1] only.
        r = urllib.request.urlopen("http://127.0.0.1:$PORT/Datalab-AI/", timeout=2)
        print(f"HTTP {r.status} http://127.0.0.1:$PORT/Datalab-AI/")
        raise SystemExit(0)
    except Exception:
        pass
print("Not ready yet — check $LOG")
raise SystemExit(1)
PY
