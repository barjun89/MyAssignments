enum Environment
{
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

function runTest(environmentdetails:Environment):void
{
    console.log(`The script is running in ${environmentdetails}`); //Prints the value of the environment 
    console.log(`The script is running in ${Environment[environmentdetails]}`); // Prints the name of the environment 
    
}
runTest(Environment.PRODUCTION);