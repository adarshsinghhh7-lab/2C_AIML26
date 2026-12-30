const EventEmitter = require('events');

const attendance = new EventEmitter();

let presentCount = 0;
let absentCount = 0;

attendance.on('studentPresent', (name, rollNo, subject) => {
    presentCount++;

    console.log("\nStudent Present:");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
    console.log("Subject:", subject);
});
attendance.on('studentAbsent', (name, rollNo) => {
    absentCount++;

    console.log("\nStudent Absent:");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
    console.log("Notification: Student is absent.");
});
attendance.on('attendanceSummary', () => {
    console.log("\n--- Attendance Summary ---");
    console.log("Total Present Students:", presentCount);
    console.log("Total Absent Students:", absentCount);
});
attendance.emit('studentPresent', 'Adarsh', 101, 'Node.js');
attendance.emit('studentPresent', 'Rahul', 102, 'Python');

attendance.emit('studentAbsent', 'Aman', 103);

attendance.emit('attendanceSummary');