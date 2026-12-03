function oddEven(num)
{
    //let num=-15;

    if(num===0)
    {
        console.log(num +" is the number");
    }
    else if(num>0 && num%2===0)
    {
        console.log(num +" is an positive even number");
    }
    else if(num<0 && num%2===0)
    {
        console.log(num +" is an negative even number");
    }
    else if (num<0 && num%2!=0)
    {
        console.log(num +" is an negative odd number");
    }
    else if (num>0 && num%2!=0)
    {
        console.log(num +" is an Positive odd number");
    }
    else{
        console.log(num + " is not an number")
    }
}

oddEven(20);
oddEven(-20);
oddEven(15);
oddEven(-15);
oddEven(0);
