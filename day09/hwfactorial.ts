function factorial(originalNumber:number):any{

let fact:number=1;
    if (originalNumber<0)
    {
        return "It is an non-negative integer";
    }
    else if(originalNumber===0||originalNumber===1)
    {
        return 1;
    }
    else {
        for(let i =2; i<=originalNumber;i++)
        {
            fact = fact*i;
        }
        return fact;
    }

}
console.log(`The Factorial of the given number is :${factorial(-5)}`);
console.log(`The Factorial of the given number is :${factorial(5)}`);
console.log(`The Factorial of the given number is :${factorial(0)}`);
