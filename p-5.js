function analyzeText(str) {
    if(typeof str !== "string" || str === " " || str === ""){
        return "Invalid";
    }

    let words = str.split(" ");
    let longWord = "";
    
    for (let i = 0; i < words.length; i++){
        if(words[i].length > longWord.length){
            longWord = words[i];
        }
    }
    let lettersWithoutSpace = words.join("");
    let token = lettersWithoutSpace.length;

    return { longwords: longWord, token }
}

let output = analyzeText("I am a little honest person");
console.log(output);