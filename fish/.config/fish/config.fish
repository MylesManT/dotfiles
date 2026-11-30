source /usr/share/cachyos-fish-config/cachyos-config.fish

# overwrite greeting
# potentially disabling fastfetch
#function fish_greeting
#    # smth smth
#end
atuin init fish | source
starship init fish | source
if set -q SSH_CONNECTION; and test "$TERM" = xterm-ghostty
    set -gx TERM xterm-256color
end

#re-colour fish from pywal only if new colors were read
if test -f ~/.cache/wal/sequences
    cat ~/.cache/wal/sequences
end
