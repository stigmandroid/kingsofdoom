#!/bin/bash
set -euo pipefail
DIR=$(cd -- "$(dirname -- "$0")" && pwd)
if [[ ${1:-} == --apply ]]; then
  exec python3 "$DIR/manage-cron.py" apply
fi
exec python3 "$DIR/manage-cron.py" plan
