const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const userRoutes = require('./routes/users');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);

const activeSockets = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    activeSockets[userId] = socket.id;
    socket.join(`user-${userId}`);
  });

  socket.on('send-message', (msg) => {
    const { receiverId } = msg;
    io.to(`user-${receiverId}`).emit('receive-message', msg);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(5000, () => console.log('Server running on port 5000'));

app.get('/', (req, res) => {
  res.send('Backend is running!');
});