const EventEmitter = require('events');

const ud=new EventEmitter();

ud.on('greet', (name) => {
    console.log(`Hello there 2C ${name}!`);
})

ud.on('exit', (num) => {
    console.log(`Thank you for visit ${num}`)
})

ud.emit('greet', "Adarsh");
ud.emit('exit', 100);