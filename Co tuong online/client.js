const socket = io();
let room = null;

function joinRoom() {
    room = document.getElementById("roomId").value.trim();
    socket.emit("joinRoom", room);
    document.getElementById("status").innerText = "Đang vào phòng " + room;

    initChess(); // từ chess.js
}

socket.on("playerCount", (count) => {
    document.getElementById("status").innerText =
        `Phòng ${room}: ${count}/2 người`;
});

socket.on("move", (data) => {
    applyMove(data.x1, data.y1, data.x2, data.y2);
});
