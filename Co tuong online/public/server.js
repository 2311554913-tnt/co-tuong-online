const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
    cors: { origin: "*" }
});

app.use(express.static("public"));

let rooms = {}; // Lưu các bàn chơi

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", (roomId) => {
        socket.join(roomId);

        if (!rooms[roomId]) {
            rooms[roomId] = { players: [] };
        }

        if (rooms[roomId].players.length < 2) {
            rooms[roomId].players.push(socket.id);
        }

        io.to(roomId).emit("playerCount", rooms[roomId].players.length);
    });

    socket.on("move", (data) => {
        io.to(data.room).emit("move", data);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);

        for (let room in rooms) {
            rooms[room].players = rooms[room].players.filter(id => id !== socket.id);
            io.to(room).emit("playerCount", rooms[room].players.length);
        }
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log("Server running on port", PORT));
