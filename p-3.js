function finalScore(omr) {
    let total = 0;
    let right = 0;
    let wrong = 0;
    let skipped = 0;

    let marks = Object.values(omr);

    if (typeof omr !== "object"){
        return "Invalid";
    }

    for (let mark of marks){
        total += mark;
    }
    if(total !== 100){
        return "Invalid";
    }

    let keys = Object.keys(omr);
    for (let key of keys){
        let mark = omr[key];
        if (key == "right"){
            right =  mark * 1;
        }
        else if(key == "wrong"){
            wrong = mark * (-0.5);
        }
        else if(key == "skip"){
            skipped = mark * 0;
        }
    }

    let totalObtainedMark = right + wrong + skipped;
    return Math.round(totalObtainedMark);
}


let output = finalScore({"right":67,"wrong":23,"skip":10});
console.log(output);
