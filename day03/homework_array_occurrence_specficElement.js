function specificElementOcurrenceInArray(number)
{   
    const specificElementOcurrence = number;
    const k=2;
    let count=0;
    for(let i=0;i<number.length;i++) // Looping through Array
    {
        if(specificElementOcurrence[i]===k)
        {
            count++; // flag increments if value is 2
        }
    }
    return count;
}
console.log(`The Total occurence of number 2 is: ${specificElementOcurrenceInArray([2,4,5,2,1,2])}`);
console.log(`The Total occurence of number 2 is: ${specificElementOcurrenceInArray([2,2,3,4,5,2,1,2])}`);
console.log(`The Total occurence of number 2 is: ${specificElementOcurrenceInArray([4,5,2,1])}`);
console.log(`The Total occurence of number 2 is: ${specificElementOcurrenceInArray([4,5,1,8,0])}`);