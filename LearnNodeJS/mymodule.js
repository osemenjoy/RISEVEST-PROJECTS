// write a module that does most of the work
const fs = require("fs")
const path = require("path")

function filterFiles(directoryPath, fileExtension,  callback) {

        fs.readdir(directoryPath, (err, data) => 
        {
            if (err) {
                return callback(err)
            }
            //console.log(data)
            filteredFiles = []
            // query for the fileextension and return only files with that extension
            for (i = 0; i < data.length; i++) {
                const extension = path.extname(data[i])
                
                //console.log(extension)
                if (extension === `.${fileExtension}`) {
                    filteredFiles.push(data[i])
                }
            }
            callback(null, filteredFiles);
        
        }
    )
}



module.exports = filterFiles