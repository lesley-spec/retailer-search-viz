#!/usr/bin/env bash
# Durable Vite start for Datalab-AI — survives Cursor agent shell teardown.
#
# Agents:
#   - NEVER pkill / kill Vite (or node on :5173).
#   - Only start if port 5173 is free.
#   - Prefer this script (or equivalent start_new_session / nohup detach),
#     not `npm run dev` inside an agent background shell.
set -euo pipefail
cd "$(dirname "$0")"
PORT=5173
LOG=/tmp/datalab-vite.log
PIDFILE=/tmp/datalab-vite.pid

if lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Vite already listening on :$PORT — leaving it alone."
  curl -s -o /dev/null -w "HTTP %{http_code} http://localhost:$PORT/Datalab-AI/\n" \
    "http://localhost:$PORT/Datalab-AI/" || true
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
        r = urllib.request.urlopen("http://localhost:$PORT/Datalab-AI/", timeout=2)
        print(f"HTTP {r.status} http://localhost:$PORT/Datalab-AI/")
        raise SystemExit(0)
    except Exception:
        pass
print("Not ready yet — check $LOG")
raise SystemExit(1)
PY
