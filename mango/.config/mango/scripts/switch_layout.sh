#!/usr/bin/env bash

# 1. Switch to the next layout
mmsg dispatch switch_layout

# 2. Grab the active monitor's layout symbol
SYMBOL=$(mmsg get all-monitors | jq -r '.monitors[] | select(.active == true) | .layout_symbol')

# 3. Map every MangoWM layout symbol to its readable name
case "$SYMBOL" in
"T") NAME="Tile" ;;
"S") NAME="Scroller" ;;
"M") NAME="Monocle" ;;
"G") NAME="Grid" ;;
"D") NAME="Deck" ;;
"CT") NAME="Center Tile" ;;
"RT") NAME="Right Tile" ;;
"VS") NAME="Vertical Scroller" ;;
"VT") NAME="Vertical Tile" ;;
"VG") NAME="Vertical Grid" ;;
"VD") NAME="Vertical Deck" ;;
"DW") NAME="Dwindle" ;;
"F") NAME="Fair" ;;
"VF") NAME="Vertical Fair" ;;
"TG") NAME="Tgmix" ;;
"DS") NAME="Dual Scroller" ;;
"N") NAME="Floating" ;;
*) NAME="$SYMBOL" ;;
esac

# 4. Show the SwayOSD notification
swayosd-client --custom-icon "view-grid-symbolic" --custom-message "$NAME"
