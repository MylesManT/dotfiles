function wallpaint
    # Open Yazi to pick an image (change ~/Pictures/Wallpapers to your wallpaper folder)
    set -l tmp (mktemp -t "yazi-chooser.XXXXXX")
    yazi ~/Pictures/Wallpapers --chooser-file="$tmp"
    set -l img_path (cat "$tmp" | string collect)
    rm -f -- "$tmp"

    # Exit cleanly if you quit Yazi without choosing a file
    if test -z "$img_path" -o ! -f "$img_path"
        echo "No image selected."
        return 1
    end

    # Prompt for contrast
    read -P "Enter contrast (1.0 - 21.0, or press Enter for default): " contrast_val
    if test -n "$contrast_val"
        wal -n --contrast "$contrast_val" -i "$img_path"
    else
        wal -n -i "$img_path"
    end

    # Set wallpaper and reload UI components
    pkill swaybg
    swaybg -i "$img_path" -m fill &
    disown
    pkill -SIGUSR2 waybar
    pkill swayosd-server
    swayosd-server -s ~/.config/swayosd/style.css & disown
    swaync-client -rs
end
