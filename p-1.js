function newPrice(currentPrice, discount) {
    if(typeof currentPrice !== "number"){
        return 'invalid!';
    }
    if(discount < 0 || discount > 100){
        return 'invalid!';
    }
    let discountPrice = currentPrice * discount / 100;
    let newPrice = (currentPrice - discountPrice).toFixed(3);
    return newPrice;
}
let output = newPrice(1500, 10);
console.log(output);