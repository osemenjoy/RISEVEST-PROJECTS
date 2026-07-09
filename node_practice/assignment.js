

function speedLimitChecker(speed) {
    const speedLimit = 70
    const pointCounter = 5
    let point = 0
    if (speed <= speedLimit) {
        console.log("You are right on track")
    }
    else {
        point = Math.floor((speed - speedLimit) - 5)
        if (point >= 12) {
            console.log("License Suspended")
        }
        else {
            console.log(point)
        }
    }
}

speedLimitChecker(180)