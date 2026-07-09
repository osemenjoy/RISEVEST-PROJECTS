const fs = require("fs")

// step 1 - receive the input
const directoryPath = process.argv[2]
const fileExtension = process.argv[3]

fs.readdir(directoryPath, (err, data) => {
    if (err) {
        return console.log(err)
    }
    //console.log(data)
    // query for the fileextension and return only files with that extension
    for (i = 0; i < data.length; i++) {
        let extension = data[i].split(".")[1]
        
        //console.log(extension)
        if (extension == fileExtension) {
            console.log(data[i])
        }
    }

}

)
