function validOtp(otp) {
    if(typeof otp !== "string"){
        return "Invalid";
    }

    let otpLength = otp.length;
    // console.log(otpLength);

    if(otpLength >= 8 && otp.startsWith("ph-")){
        return true;
    }
    else{
        return false;
    }
}

let output = validOtp("ph-39458354");
console.log(output);