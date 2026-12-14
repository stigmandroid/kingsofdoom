#!/bin/bash

cd /home/stigmandroid/apps/kingsofdoom || exit 1

SECRET=$(grep '^CWL_ARCHIVE_SECRET=' .env.local | cut -d= -f2-)

curl -s -X POST \
  -H "x-kod-cwl-secret: $SECRET" \
  http://localhost:3000/api/admin/war-archive \
  >> /home/stigmandroid/apps/kingsofdoom/logs/war-archive-cron.log 2>&1

echo "" >> /home/stigmandroid/apps/kingsofdoom/logs/war-archive-cron.log
