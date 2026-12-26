const cells = document.querySelectorAll(.cell")
const message = document.getElementById("message")
const restart = document.getElementById("restart")

let currentPlayer = "X";
let gameActive = true;

const winCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner() {
    for (const combination of winCombinations) {
        const[a, b, c] = combination;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            message.textContent = "Победил: " + currentPlayer;
            gameActive = false;
            return;
        }

         
    }

    if ([...cells].every(cell.textContent !== "")){
        message.textContent = "Ничья";
        gameActive = false;
        return;
    }
    
    currentPlayer = currentPlayer === "X" ? "0" : "X";
    message.textContent = "Ход: " + currentPlayer;
}

