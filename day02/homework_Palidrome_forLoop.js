function palidrome(originalNumber)
{
    let reverse=0;
    let number=originalNumber;
    let numberLength = Math.abs(originalNumber).toString().length;

    if(number>0)
    {
        for(let i=0;i<numberLength;i++)
            {
                let lastnumber = number % 10;
                reverse = (reverse *10)+lastnumber;
                number = Math.floor(number/10);
            }

        if(reverse===originalNumber)
        {
            console.log("The Original Number is "+originalNumber+
                " .The Reverse Number is "+reverse+" .So The number "+originalNumber+"  is a palindrome");
        }
        else{
            console.log("The Original Number is "+originalNumber+
                " .The Reverse Number is "+reverse+" .So The number "+originalNumber+"  is not a palindrome");
        }
    }
    else
    {
        console.log("The number "+number+"  is not a palindrome");
    }
}
palidrome(-121);
palidrome(121);
palidrome(1331);
palidrome(123);
palidrome(10);

