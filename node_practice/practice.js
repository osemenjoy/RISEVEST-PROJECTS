// for in for objects
const Person = {
    name: "osemen",
    age: 20
}

for (let p in Person) {
    console.log(`${p} : ${Person[p]}`)
}

// for of for arrays
colors = ["Blue", "Green", "Yellow"]
for (let color of colors)
    console.log(color)