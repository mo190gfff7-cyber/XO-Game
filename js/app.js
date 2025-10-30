var blocks = document.getElementsByClassName('block')

var click_block = function (e) {
    e.preventDefault()
    if (this.textContent !== '') {
        return
    }
    this.textContent = get_sign()

    if (check_winner() === 1) {
        winner.textContent = "Player 1"
        restart.attributes.removeNamedItem("hidden")
    } else if (check_winner() === 2) {
        winner.textContent = "Player2"
        restart.attributes.removeNamedItem("hidden")
    }

}

var turn = document.getElementById('turn')

var get_turn = function () {
    if (turn.textContent === "Player 1: X") {
        turn.textContent = "Player 2: O"
        return 1
    }
    turn.textContent = "Player 1: X"
    return 0
}

var get_sign = function () {
    playerToPlay = get_turn()

    if (playerToPlay === 1) {
        return 'X'
    }

    return 'O'
}


var winner = document.getElementById('winner')

var check_winner = function () {
    var winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (blocks[a].textContent &&
            blocks[a].textContent === blocks[b].textContent &&
            blocks[a].textContent === blocks[c].textContent) {

            return blocks[a].textContent === 'X' ? 1 : 2;
        }
    }
    return false;
};

var restart = document.getElementById('restart')

var restart_game = function () {
    location.reload()
}



for (var index = 0; index < blocks.length; index++) {
    blocks[index].addEventListener('click', click_block)

}

restart.addEventListener('click', restart_game)
