function duplicatenumbersInArray()
{
    let number =[10, 20, 30, 20, 40, 10, 50];
     sortedArray= number.sort((a, b) => a - b);
    console.log ("The sorted Array");
    console.log(sortedArray);   // Prints Sorted Array
    console.log("The duplicate number are ");
    for(let i=0;i<sortedArray.length;i++)
    {
        if(number[i]===number[i+1]) // compares 1st number and second Number
        {
            console.log(number[i]);
        }
    }
    
}
duplicatenumbersInArray()


