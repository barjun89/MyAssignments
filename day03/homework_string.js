function stringMethod()
{
    let example = "Hello World";
    let splittedExample = example.split(" ");
    console.log(`The last word is ${splittedExample[splittedExample.length-1]} whose length is ${splittedExample[splittedExample.length-1].length}`);

    let sample = " fly me to the moon ";
    let splittedSample = sample.trim().split(" ");
    console.log(`The last word is ${splittedSample[splittedSample.length-1]} whose length is ${splittedSample[splittedSample.length-1].length}`);

}
stringMethod()
