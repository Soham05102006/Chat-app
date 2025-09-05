//const moment = require("moment");

const socket = io();
//import moment from 'moment'
const clientsNum = document.getElementById('clientsNum');
const msgContainer = document.getElementById('msg-container');
const msgForm = document.getElementById('msg-form');
const msgInput = document.getElementById('msg-input');
const nameInput = document.getElementById('name-input');

msgForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    sendMessage();
})

socket.on('clients-total', (data)=>{
    clientsNum.innerText = `${data} users online`;
})

 function sendMessage (){
    if(!msgInput.value) return;
  
   const data = {
    name: nameInput.value,
    message: msgInput.value,
    dateTime: new Date()

   }
   socket.emit('message', data);
    addMessagetoUI(true, data);
    msgInput.value = '';
}

socket.on('chat-message', (data)=>{
    console.log(data);
    addMessagetoUI(false, data);
})

function addMessagetoUI(isOwnMessage, data){
    clearFeedback()
    const element = ` <li class="${isOwnMessage? 'msg-right': 'msg-left'}">
                <p class="msg">
                   ${data.message}
                    <span>${data.name} # ${moment(data.dateTime).fromNow()} </span>
                </p>
            </li>`
    msgContainer.innerHTML += element;
    scrollToBottom();
}

function scrollToBottom(){
  msgContainer.scrollTo(0, msgContainer.scrollHeight);

}
msgInput.addEventListener('focus', (e)=>{
    socket.emit('feedback', {
        feedback: `${nameInput.value} is typing a message...`,
    })
})
msgInput.addEventListener('keyPress', (e)=>{
     socket.emit('feedback', {
        feedback: `${nameInput.value} is typing a message...`,
    })
})
msgInput.addEventListener('blur', (e)=>{
     socket.emit('feedback', {
        feedback: '',
    })
})

socket.on('feedback', (data)=>{
    clearFeedback()
     const feed= ` <li class="msg-feedback">
                <p class="feedback" id="feedback">
                    ${data.feedback} 
                   
                </p>
            </li>`
            msgContainer.innerHTML += feed;
 
});
function clearFeedback(){
    document.querySelectorAll('li.msg-feedback').forEach(feed =>{
        feed.parentNode.removeChild(feed);
    })
}