
const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = createServer(app);

const prisma = require('./config/prisma');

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
const messageRoute = require('./routes/message.route');

const onlineUser = {};

io.on('connection', (socket) => {

    // User connected
    socket.on('user_connected', (userId) => {
        onlineUser[Number(userId)] = socket.id;

        console.log('Online Users:', onlineUser);
    });

    // Send and save private message
    socket.on('private_msg', async ({ senderId, receiverId, msg }) => {
        try {

            // Save message in database
            const newMessage = await prisma.message.create({
                data: {
                    senderId: Number(senderId),
                    receiverId: Number(receiverId),
                    content: msg
                }
            });

            console.log('Message Saved:', newMessage);

            // Find receiver socket
            const receiverSocketId = onlineUser[Number(receiverId)];

            // Send message to receiver
            if (receiverSocketId) {
                io.to(receiverSocketId).emit('receive_msg', newMessage);
            }

            // Confirm message to sender
            socket.emit('message_sent', newMessage);

        } catch (error) {
            console.log('Message Error:', error);

            socket.emit('message_error', {
                message: 'Failed to send message'
            });
        }
    });

    // Disconnect
    socket.on('disconnect', () => {

        for (const userId in onlineUser) {
            if (onlineUser[userId] === socket.id) {
                delete onlineUser[userId];
            }
        }

        console.log('User Disconnected:', socket.id);
        console.log('Online Users:', onlineUser);
    });

});

app.use('/user', userRoute);
app.use('/message', messageRoute);

server.listen(9000, () => {
    console.log('App Started At http://localhost:9000');
});
