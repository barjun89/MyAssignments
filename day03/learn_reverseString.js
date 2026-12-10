function reverseString(name)
{
    console.log("The Original String is: "+name); // Using Concatenation
    let reverseString="";
    for(let i=name.length;i>=0;i--) 
    {
          reverseString = reverseString+name.charAt(i); // Using String methods
    }
console.log("The Reversed String is: "+reverseString); // Not returning the value
}
reverseString("Vineeth")