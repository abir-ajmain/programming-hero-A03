function gonoVote(array) {
    let ha = 0;
    let na = 0;

    if(Array.isArray(array) == false){
        return "Invalid";
    }
    
    for(let element of array){
        
        if(element == "ha"){
            ha += 1;
        }
        if(element == "na"){
            na += 1;
        }
    }

    if(ha > na){
        return true;
    }
    else if(ha == na){
        return "equal";
    }
    else{
        return false;
    }
}

let output = gonoVote(["ha","na","ha","na"]);
console.log(output);