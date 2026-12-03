// 1) Arithmetic operator

let a= 100;
let b= 50;
let c= 30;
console.log("**********************Arithmetic Operator*****************************");
// Addition
console.log("Addition of two number: ", a+b);
// Subraction
console.log("Subraction of two number: ",a-b);
// Multiplication
console.log("// Multiplication of two number: ",a*b);
// Division that result with decimal
console.log("Division that result without decimal of two number if two number ae exact divisble: ",a/b);
console.log("Division that result with decimal of two number if two number ae not exact divisble: ",a/c);
// Divison that gives remainder result
console.log("Division of two number that gives reminder: ",a%c);
// Divison that gives Quotient result
console.log("Addition of two number that gives Quotient: ",Math.floor(a/c));


// 2) Assignmet operator ---> These are used to assign value to variable

let x =10;
let y = 5;
// let z:15; Applicable only in typescript

console.log("**********************Assignmet Operator*****************************");
console.log("Simple Assignment Opertor (=): ",x=y); // Same as  x = y
console.log("Add Assignment Opertor (+=): ",x+=y); // Same as  x = x + y
console.log("Subtract Assignment Opertor (-=): ",x-=y); // Same as x = x - y
console.log("Multiply Assignment Opertor (*=): ",x*=y); // Same as x = x * y
console.log("Divide Assignment Opertor (/=): ",x/=y); // Same as  x = x / y
console.log("Remainder Assignment Opertor (%=): ",x%=y); // Same as  x = x % y
//console.log("Colon Assignment Opertor (:): ",x:20); // Same as  x = 20 Applicableonly in Typescript


//3) Comparision Operator

let m= 1;
let n= 0;
let o=true;
let p=false;

console.log("**********************Comparision Operator*****************************");
console.log("Less than Operator (<): ",m<n);
console.log("Greater than Operator (>): ",m>n);
console.log("Less than Equal to Operator (<=): ",m<=n);
console.log("Greater than Equal to Operator (>=): ",m>=n);
console.log("Not Equal to Operator (!=): ",m!=n);
console.log("comparison Operator (==): ",m==o);// Compares only the values and not the type of[datatype]
console.log("comparison Operator (===): ",n===p);// Compares both the values and the type of[datatype]


// 4) Logical Operator

let d= 50;
let e = 30;

console.log("**********************Logical Operator*****************************");
console.log("OR Operator: ",d==50 || e!=30); // Any one Condition needs to meet
console.log("AND Operator: ",d==50 && e!=30); // Both Condition needs to meet

// 4) Increment/Decrement Operator

let num= 50;
let newnum = 100;


console.log("**********************Increment/Decrement Operator*****************************");
console.log("Post Increment Operator: ",num++); // Prints number then increment by 1
console.log("<----Know the current value of num:----> ",num);
console.log("Pre Increment Operator: ",++newnum); // increment by 1 and then prints
console.log("<----Know the current value of newnum:----> ",newnum);
console.log("Post Decrement Operator: ",num--); // Prints number then decrement by 1
console.log("<----Know the current value of num:----> ",num);
console.log("Pre Decrement Operator: ",--newnum); // decrement by 1 and then prints
console.log("<----Know the current value of newnum:----> ",newnum);




// Interview Question

console.log("**********************Interview Question*****************************");

let sum = 10;

console.log(sum++ + --sum - ++sum);

// Explanation
// Intial sum = 10;
//After 1st step sum++ ----> sum = 10
//Current sum - 11 After 2nd step --sum ----> sum = 10
//Current sum - 10 After 3rd step ++sum ----> sum = 11

// Result === 10+10-11 = 9


console.log(++sum + sum++ - sum--);

// Explanation
// Intial sum = 11;
//After 1st step ++sum ----> sum = 12
//Current sum - 12 After 2nd step sum++ ----> sum = 12
//Current sum - 13 After 3rd step sum-- ----> sum = 13

// Result === 12+12-13 = 11


console.log(--sum - sum++ + sum--);

// Explanation
// Intial sum = 12;
//After 1st step --sum ----> sum = 11
//Current sum - 11 After 2nd step sum++ ----> sum = 11
//Current sum - 12 After 3rd step sum-- ----> sum = 12

// Result === 11-11+12 = 12


console.log(sum-- - ++sum + --sum);

// Explanation
// Intial sum = 11;
//After 1st step sum-- ----> sum = 11
//Current sum - 10 After 2nd step ++sum ----> sum = 11
//Current sum - 11 After 3rd step --sum ----> sum = 10

// Result === 11-11+10 = 10


//console.log(sum++ - sum-- * sum-- / sum + sum);

// Explanation
// Intial sum = 10;
//After 1st step sum++ ----> sum = 10
//Current sum - 11 After 2nd step sum-- ----> sum = 11
//Current sum - 10 After 3rd step sum-- ----> sum = 10
// current sum - 9


// Result === 10-11*10/9 + 9 = -100

console.log(sum++ - sum-- * sum-- / sum + sum);

// Explanation
// Intial sum = 10;
//After 1st step sum++ ----> sum = 10
//Current sum - 11 After 2nd step sum-- ----> sum = 11
//Current sum - 10 After 3rd step sum-- ----> sum = 10
// current sum - 9

// Division happens first then multiplication then subracion then addition

//10/9 = 1.111
//11*1.11111 = 12.22222
//10-12.22222 = -2.222222222222222
// -2.2222 + 9 = 6.7777

// Result = 6.7777
