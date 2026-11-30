#!/bin/bash
sleep 5
DISP=1
while [ -e "/tmp/.X${DISP}-lock" ] || [ -e "/tmp/.X11-unix/X${DISP}" ]; do
  DISP=$((DISP + 1))
done

xinit /usr/bin/nvidia-settings -a ColorRange=1 -- :${DISP}
