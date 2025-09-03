const fs = require("fs");
//const myFile = fs.readdirSync("./");
//console.log(myFile);

fs.readdir("$", (err, myFile) => {
if (err) console.log("Error", err)
    else console.log("Result", myFile)
})