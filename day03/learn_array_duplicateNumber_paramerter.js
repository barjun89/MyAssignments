function duplicatenumbersInArrayUsingParameters(number)
{
     sortedArray= number.sort((a, b) => a - b);
    console.log ("The sorted Array");
    console.log(sortedArray);   // Prints Sorted Array
    let count = 0;
    for(let i=0;i<sortedArray.length;i++)
    {
        if(number[i]===number[i+1]) // compares 1st number and second Number
        {
            console.log("The duplicate number is ",number[i]);
            count++;
        }
    }

    if(count===0)
    {
        console.log("There is no duplicate in the array");
    }
    
}
duplicatenumbersInArrayUsingParameters([10, 20, 30, 20, 40, 10, 50]);
duplicatenumbersInArrayUsingParameters([5, 3, 8, 3, 5, 9]);
duplicatenumbersInArrayUsingParameters([1, 2, 3, 4]);
duplicatenumbersInArrayUsingParameters([7, 7, 7, 2]);