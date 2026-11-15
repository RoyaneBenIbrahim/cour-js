let x1,x2;
let delta;

delta = ((-3)**2)-(4*6*9)

if(delta >0){
    x1 = (-3 + Math.sqrt(delta)/(2*6))
    x2 = (-(-3) - Math.sqrt(delta)/(2*6))
}else if (delta==0){
    x1=(-(-3)) / (2*6)
    x2=x1
}else{
    x1="pas de solution reel"
    x2="pas de solution réel"
}
console.log("x1="+ x1);
console.log("x2="+ x2);