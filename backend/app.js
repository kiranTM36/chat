const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = createServer(app);

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        credentials: true
    }
});

const userRoute = require('./routes/user.route');

io.on('connection', (socket) => {
    console.log("User connected => ", socket.id);

    socket.on('chat', ({ socketId, chat }) => {
        console.log(socketId, "=>", chat);
    });

    socket.on('private_msg', ({ receiverId, msg }) => {
        io.to(receiverId).emit('receive_msg', {
            socket: socket.id,
            message: msg
        });
    });

    socket.on('disconnect', () => {
        console.log("User Disconnected => ", socket.id);
    });
});

app.use('/user', userRoute);

server.listen(9000, () => {
    console.log("App Started At http://localhost:9000");
});