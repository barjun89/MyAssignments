function fibonacci(fibonnaciNumber:number):any
{
    let firstNumber:number = 0;
    let secondNumber:number = 1;
    if(fibonnaciNumber<0)
    {
        console.log(`The number ${fibonnaciNumber} is an negative integer`);
    }
    else if(fibonnaciNumber===0 || fibonnaciNumber===1)
    {
        console.log(`The Fibonnaci Number series of ${fibonnaciNumber} is: ${firstNumber}`);
    }
    else{
        console.log(`The Fibonnaci Number series of ${fibonnaciNumber} is:`);
        for(let i=0;i<fibonnaciNumber;i++)
        {
            console.log(`${firstNumber}`);
            let lastNumber = firstNumber + secondNumber;
            firstNumber = secondNumber;
            secondNumber = lastNumber;
            
        }
    }
}
fibonacci(7);
fibonacci(0);
fibonacci(1);
fibonacci(-7);
fibonacci(2);