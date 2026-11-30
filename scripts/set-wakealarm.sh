#!/usr/bin/env bash
# Clear any existing alarm register first
/usr/bin/rtcwake -m disable

# Schedule for today at 12:45 if shutting down between 00:00 and 12:44, otherwise tomorrow at 12:45
CURRENT_HM=$(date +%H%M)
if [ "$CURRENT_HM" -lt 1245 ]; then
    TARGET=$(date -d "today 12:45" +%s)
else
    TARGET=$(date -d "tomorrow 12:45" +%s)
fi

/usr/bin/rtcwake -m no --utc -t "$TARGET"
