function game-mode --wraps='sudo /usr/local/set_game.sh' --wraps='sudo /usr/local/bin/set_game.sh' --description 'alias game-mode sudo /usr/local/bin/set_game.sh'
    sudo /usr/local/bin/set_game.sh $argv
end
