#!/usr/bin/env bash

# Toggle play/pause
playerctl play-pause
sleep 0.15

# Grab metadata from the active player
TITLE=$(playerctl metadata title 2>/dev/null)
ARTIST=$(playerctl metadata artist 2>/dev/null)
STATUS=$(playerctl status 2>/dev/null)
ART_URL=$(playerctl metadata mpris:artUrl 2>/dev/null)

# Exit if nothing is active
[ -z "$TITLE" ] && exit 0

ICON_PATH="/tmp/mako-media-art"

# Handle both local file:// paths and remote https:// URLs
if [[ "$ART_URL" == file://* ]]; then
    ICON_PATH="${ART_URL#file://}"
elif [[ "$ART_URL" == http* ]]; then
    curl -sL "$ART_URL" -o "$ICON_PATH"
else
    ICON_PATH="audio-x-generic"
fi

# Send replacement notification to Mako
notify-send -a "Media" -h string:x-canonical-private-synchronous:media-osd -i "$ICON_PATH" "$STATUS: $TITLE" "$ARTIST"
