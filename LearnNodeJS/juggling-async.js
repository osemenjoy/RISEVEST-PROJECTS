const http = require("http")

const firstUrl = process.argv[2]
const secondUrl = process.argv[3]
const thirdUrl = process.argv[4]


let result = []
let count = 0

function printResult() {
    for (i =0; i < 3; i++) {
        console.log(result[i])
    }
}

function httpGet(url_index) {
    http.get(process.argv[2 + url_index], (response) => {
        response.setEncoding('utf8')
        let data = ""

        response.on("data", (chunk) => {
            data += chunk
        })

        response.on("end", () => {
            result[url_index] = data
            //console.log(result)
            count ++;

            if (count === 3) {
                // print result
                printResult()
            }
        })

    }).on("error", console.error)
}

for (i = 0; i < 3; i++) {
    httpGet(i)
}