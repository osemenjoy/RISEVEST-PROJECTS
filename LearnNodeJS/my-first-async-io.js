const fs = require('fs')

const userInput = process.argv[2]

// const content = fs.readFile(userInput).toString().split('\n')
fs.readFile(userInput, 'utf8', (err, data) => {
    if (err) {
        return console.log(err) 
    }
    else {
        let count = data.split("\n").length - 1
        console.log(count) 
    }
}
)

