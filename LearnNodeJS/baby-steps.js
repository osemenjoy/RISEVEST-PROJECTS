// step 1 - receive input from index 2
const userInput = process.argv.slice(2)

// loop through the array and sum it up
let sum = 0
for (i = 0; i < userInput.length; i++) {
    sum += parseInt(userInput[i])
}

// print sum
console.log(sum)