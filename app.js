const express = require('express');
const path = require('path');
const { Socket } = require('socket.io');
const app = express();
const port= process.env.port || 4000;
const server = app.listen(port, ()=> console.log(`${port} is running`));

const io = require('socket.io')(server);

io.on('connection', onConnected);

let socketsconnected = new Set();

function onConnected(socket){
    console.log(socket.id);
    socketsconnected.add(socket.id);

    io.emit('clients-total', socketsconnected.size);

    socket.on('disconnect', ()=>{
        console.log('socket discconected', socket.id);
        socketsconnected.delete(socket.id);
          io.emit('clients-total', socketsconnected.size);
    });
    socket.on('message', (data)=>{
    console.log(data);
    socket.broadcast.emit('chat-message', data);
});
    socket.on('feedback', (data)=>{
        socket.broadcast.emit('feedback', data);
        feedback: '';
    });
}

app.use(express.static(path.join(__dirname, 'public')));
