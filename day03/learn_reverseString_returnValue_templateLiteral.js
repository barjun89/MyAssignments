function reverseString(name)
{
    console.log (`The original string is: ${name}`); // Template Literal
    let reverseString="";
    for(let i=name.length-1;i>=0;i--)   
    {
          reverseString = reverseString+name[i]; // Using non string method
    }
    return reverseString;   // Returning Value
}
console.log(`The Reversed String is: ${reverseString("Vineeth")}`); // Template Literal