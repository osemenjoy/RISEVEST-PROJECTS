const filterModule = require("./mymodule")
const fs = require("fs")

// step 1 - receive the input
const directoryPath = process.argv[2]
const fileExtension = process.argv[3]

filterModule(directoryPath, fileExtension, (err, data) => { 
    if (err) {
        console.error(err)
        return;
    }
    for (i = 0; i < data.length; i++) {
        console.log(data[i])
    }
});