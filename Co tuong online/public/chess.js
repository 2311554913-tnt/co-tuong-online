let canvas, ctx;
let boardSize = 50;
let selected = null;

// Bàn cờ mẫu (tối giản)
let board = [
    ["r","m","e","g","k","g","e","m","r"],
    [".",".",".",".",".",".",".",".","."],
    [".","c",".",".",".",".",".","c","."],
    ["p",".","p",".","p",".","p",".","p"],
    [".",".",".",".",".",".",".",".","."],
    [".",".",".",".",".",".",".",".","."],
    ["p",".","p",".","p",".","p",".","p"],
    [".",".",".",".",".",".",".",".","."],
    [".","c",".",".",".",".",".","c","."],
    ["r","m","e","g","k","g","e","m","r"]
];

function initChess() {
    canvas = document.getElementById("board");
    ctx = canvas.getContext("2d");

    canvas.addEventListener("click", handleClick);
    drawBoard();
}

function drawBoard() {
    ctx.clearRect(0,0,450,500);

    for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 9; x++) {
            ctx.strokeRect(x * boardSize, y * boardSize, boardSize, boardSize);

            if (board[y][x] !== ".") {
                ctx.fillText(board[y][x], x * boardSize + 20, y * boardSize + 30);
            }
        }
    }
}

function handleClick(evt) {
    let rect = canvas.getBoundingClientRect();
    let x = Math.floor((evt.clientX - rect.left) / boardSize);
    let y = Math.floor((evt.clientY - rect.top) / boardSize);

    if (!selected) {
        selected = { x, y };
    } else {
        socket.emit("move", {
            room,
            x1: selected.x, y1: selected.y,
            x2: x, y2: y
        });

        applyMove(selected.x, selected.y, x, y);
        selected = null;
    }
}

function applyMove(x1, y1, x2, y2) {
    board[y2][x2] = board[y1][x1];
    board[y1][x1] = ".";
    drawBoard();
}
