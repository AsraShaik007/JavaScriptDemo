//*********Functions*********

// Declaration
function sub(a,b)
{
    return a-b;
}

// Expression
const add=function(a,b)
{
    return a+b;
}

// Arrow function or Lambda Expression
const mul=(a,b)=>{return a*b};

// Printing Data
console.log(sub(3,1));
console.log(add(6,4));
console.log(mul(10,5));



//*********Arrays*********

let arr=[10,20,30,40,50,60]
console.log(arr);

// for loop
for(let i=0; i<arr.length; i++)
{
    console.log(arr[i]);
}

// opertaions
arr.push(100);
arr.pop(0);
arr.unshift(100);
arr.shift();
arr.splice();
console.log(arr);

// forOf loop
for(const i of arr)
{
    console.log(i);
}

// forEach loop
arr.forEach((val,i,arr)=>{
    console.log(val,i,arr);
})

// Most used Operations forEach,filter,map
let arr1=[100,200,300,400,500];
let newArr=arr1.forEach(val=>val);
let newArr1=arr1.filter(val=>val%2==0);
let newArr2=arr1.map(val=>val%2==0);
console.log(newArr);
console.log(newArr1);
console.log(newArr2);

// For adding two Arrays
let arr2=["Naruto","Hinata","Itachi","Izumi"];
let newArr3=[...arr1,...arr2]
console.log(newArr);



// *********Objects*********

// JSON --> JavaScript Object Notation

// Nesting in Objects{}
let obj={
    id:1,
    name:'Izumi',
    age:25,
    address:
    {
        village:'Leaf Village'
    },
    sayHi:function()
    {
        console.log("Hi");
    },
    techStack:["HTML","CSS","JAVA SCRIPT","REACT","SPRING","SPRINGBOOT","NODEJS","JAVA"]
};

console.log(obj.name);
obj.sayHi();
console.log(obj.techStack);
console.log(obj.address.village);