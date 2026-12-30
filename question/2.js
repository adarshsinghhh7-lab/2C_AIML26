const EventEmitter = require('events');

const exam = new EventEmitter();

exam.on('examStarted', () => {
    console.log("Examination has started!");
});

exam.on('answerSubmitted', (rollNo, answer) => {
    console.log("\nAnswer Submitted:");
    console.log("Roll Number:", rollNo);
    console.log("Answer:", answer);
});

exam.on('timeWarning', () => {
    console.log("\nWarning: Only 5 minutes remaining!");
});

exam.on('examCompleted', () => {
    console.log("\nExamination has been completed.");
});

exam.on('examSubmitted', () => {
    console.log("Student has successfully submitted the examination.");
});
exam.emit('examStarted');

exam.emit('answerSubmitted', 101, 'EventEmitter is a class in Node.js.');

exam.emit('answerSubmitted', 102, 'It is used to handle events.');

exam.emit('timeWarning');

exam.emit('examCompleted');

exam.emit('examSubmitted');