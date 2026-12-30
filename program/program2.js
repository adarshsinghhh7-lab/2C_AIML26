const fs= require('fs');
fs.writeFile('std.txt', 'Name: Adarsh', (err) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log('File Created');
    }
})

fs.appendFile( 'std.txt', '\nAge: 20', (err) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log('File Updated');
    }
})