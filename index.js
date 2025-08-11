// npm install prompt-sync
const prompt = require("prompt-sync")();
var randomnumber = () => {
    return Math.ceil(Math.random() * 3);
};
var a ,b ,c ;
switch(randomnumber()){
    case 1 :
        a = "amazing";
        break;
    case 2 : a = "crazy";
        break;
    case 3 : a = "fire";
        break;
}
switch(randomnumber()){
    case 1 :
        b = "engines";
        break;
    case 2 : b = "foods";
        break;
    case 3 : b = "Garments";
        break;
}
switch(randomnumber()){
    case 1 :
        c = "Bros";
        break;
    case 2 : c = "Limits";
        break;
    case 3 : c = "Hubs";
        break;
}
console.log(a ,b ,c)