function isStringAnagram(word1,word2)
{
    console.log(`The first word is: ${word1} and the Second word is: ${word2}`);
    word1 = word1.trim().toLowerCase().split('').sort(); // Trims word1. then converts into lower case. Converts word1 into string array
    word2 = word2.trim().toLowerCase().split('').sort(); // Trims word2. then converts into lower case. Converts word2 into string array
    console.log(`The trimmed and Sorted first word in lower case is: ${word1}`);
    console.log(`The trimmed and Sorted second word in lower case is: ${word2}`);
    let count = 0; // Set a counter
    if(word1.length===word2.length) // Compares length of the two string to determine anagram or not
    {
        for(i=0;i<word1.length;i++) // Loop the array
        {
            if(word1[i]===word2[i]) // Compares each character in both the words
            {
                count++; // increments by 1 if the words are same
                console.log(word1[i]);
            }
        }
        if(count===word1.length) // compares if the counter and length of the words are same
        {
            return "Both the given words are Anagram";
        }
        else
        {
            return "Both the given words are not Anagram";
        }
    }
    else{
        return "Both Strings is not of same length. Hence it is not anagram";
    }
}
console.log(isStringAnagram('lisTEN', 'siLENt'))
console.log(isStringAnagram('Hello', 'World'))
console.log(isStringAnagram('JokithKrishna', 'Nandhikashri'))