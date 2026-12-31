// Union Type Alias

type  paymentMethod= "UPI"|"creditCard"|"PayPal";

function makePayment(paymentOption:paymentMethod):void
{
    if(paymentOption==="creditCard")
    {
        console.log(`The Payment Option selected is ${paymentOption}`);
    }
    else if(paymentOption==="UPI")
    {
        console.log(`The Payment Option selected is ${paymentOption}`);
    }
    else if(paymentOption==="PayPal")
    {
        console.log(`The Payment Option selected is ${paymentOption}`);
    }
    else{
        console.log(`The Payment Option selected is not UPI or creditCard or PayPal`);
    }
}

// Calling a function

makePayment("UPI");
makePayment("creditCard");
makePayment("PayPal");
//makePayment("Banking"); // to determine the compile time error