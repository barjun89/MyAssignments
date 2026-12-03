function printOddEvenNumber()
{
    console.log("*****Even Numbers*********");
    for(let i=1;i<=20;i++)    
    {
        if(i%2===0)
        {
            console.log(i);
        }   
    }

    console.log("*****odd Numbers*********");
    for(let i=1;i<=20;i++)    
    {
        if(i%2!=0)
        {
            console.log(i);
        }   
    }
}
printOddEvenNumber()