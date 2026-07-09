const fs = require('fs')

const userInput = process.argv[2]
// console.log(userInput)
// read file and convert buffer to string
const content = fs.readFileSync(userInput).toString().split('\n')

// count and reduce by one because the last text line is not a new line
const count = content.length - 1
// console.log(content)
console.log(count)

// 