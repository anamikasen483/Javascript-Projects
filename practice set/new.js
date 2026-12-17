console.log("arun");
let a=7;
a=11;
let b=8;
b=10;
const a1 = {
name : "kasturi",
student : 10,
class : "v"
}
a1['sec'] = "c";
console.log(a1);
 a=45;
 b=9;
console.log("a+b = ", a+b);
console.log("a-b = ", a-b);
console.log("a*b = ", a*b);
console.log("a/b = ", a/b);
console.log("a%b = ", a%b);
console.log("a ** b = ", a**b);
console.log("a++ = ", ++a);
console.log("++a = ", ++a);
console.log("--a = ", --a);
console.log("a-- = ", a--);
let c = 4;
c += 5;
c -= 2;
console.log(c);
let x = 2;
let y = "2";
console.log("x == y is", x == y);
console.log("x != y is", x != y);
console.log("x === y is", x === y);
console.log("x !== y is", x !== y);
x = 7;
y = 9;
console.log(x<y && x==7);
console.log(x>y || y==9);
console.log(! x<y);

/*if(a<10){
    console.log('go to school';}
    else if (a>10 && a==20) {
        console.log('go to college');} 
        else if (a<30 && a==30) {
            console.log('go to office');}
else {console.log('take bed rest');}*/
/*let z = 21;
if (z >= 10) {
   return "good"; 
}
else if (z >= 20) {
    return "better";
}
else if (z >= 30) {
    return "best";
}
else {
    return "bad";
}
console.log(z);*/
let z = 32;
let value = "";
if(z >=10 && z <20){
    value = "good";
} else if(z >= 20 && z <30){
    value = "better";
} else if(z >= 30 && z <40){
    value = "best";
} else {
    value = "bad";
}

console.log("value:", value);
let age = 27;
let q = age > 38 ? "yes" : "no"
console.log(q);
let sum = 0;
let n = 15;
for ( let i = 0; i < n; i++) {
   sum += (i + 1);
    //console.log((i + 1), "+");
}
console.log("sum of first" + n + "natural number is" + sum);
let obj = {
anu: 89,
bhanu: 38,
shiv: 98,
}
//for (let a in obj) {
   // console.log("marks of" +  a  +  "is"  +  obj[a]);
for (let b of "siliguri") {
    console.log(b);
    
}   


