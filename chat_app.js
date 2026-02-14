const EventEmitter = require('events')
const emitter = new EventEmitter()

function sendMessage(username, message, emitter) {
  emitter.emit('message', username, message)
}

emitter.on('message', (username, message) => {
  console.log(`${username}: ${message}`)
})

sendMessage('Alice', 'Hello, everyone!', emitter)
sendMessage('Bob', 'Hi, Alice!', emitter)
sendMessage('Charlie', 'Good morning!', emitter)
