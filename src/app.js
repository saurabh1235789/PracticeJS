import express from 'express';
import {Server} from 'socket.io';
import cors from 'cors';
import http from 'http';
import connectDB from './config.js';
import { chatModel } from './chat.schema.js';

const app = express();

// 1. Create a server using http
const server = http.createServer(app);

// 2. create socket server
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});


//3. use socket events
io.on('connection', (socket) => {
  console.log(`User connected: `);

  socket.on('join', (data) => {
        socket.username = data;

        // load old messages from database
        chatModel.find().sort({timestamp:1}).limit(100)
          .then((messages) => {
            socket.emit('load_old_messages', messages);
        }).catch(err =>{
          console.error('Error loading old messages:', err);
        })
    });

  socket.on('new_message', (message) =>{
    const newChatMessage = new chatModel({
      username: socket.username,
      message: message,
      timestamp: new Date()
    });
    newChatMessage.save();
    socket.broadcast.emit('broadcast_message', socket.username + ": " + message);
  })

  socket.on('disconnect', () => {
    console.log('User disconnected', socket.id);
  });
});

server.listen(3100, () => {
  console.log('SERVER RUNNING');
  connectDB();
});