#!/usr/bin/env bash
led="/sys/class/leds/input22::numlock/brightness"
[ "$(cat "$led" 2>/dev/null)" != "0" ] && exit 0

btn_file="/tmp/ydotool_btn"
btn="$(cat "$btn_file" 2>/dev/null || echo 0)"
step=25

case "$1" in
  up)         ydotool mousemove -- 0 -$step ;;
  down)       ydotool mousemove -- 0 $step ;;
  left)       ydotool mousemove -- -$step 0 ;;
  right)      ydotool mousemove -- $step 0 ;;
  up-left)    ydotool mousemove -- -$step -$step ;;
  up-right)   ydotool mousemove -- $step -$step ;;
  down-left)  ydotool mousemove -- -$step $step ;;
  down-right) ydotool mousemove -- $step $step ;;
  btn-left)   printf '0' > "$btn_file" ;;
  btn-mid)    printf '2' > "$btn_file" ;;
  btn-right)  printf '1' > "$btn_file" ;;
  click)      ydotool click $((0xC0 + btn)) ;;
  dblclick)   ydotool click --repeat 2 --next-delay 50 $((0xC0 + btn)) ;;
  hold)       ydotool click $((0x40 + btn)) ;;
  release)    ydotool click $((0x80 + btn)) ;;
esac
