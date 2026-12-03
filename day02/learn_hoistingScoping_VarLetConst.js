
// Declaration

console.log("******Declaration*********");

var physicsMark = 90;
let chemistryMark = 95;
let mathsMark = 98;
const totalMark = 100;

console.log(physicsMark);
console.log(chemistryMark);
console.log(mathsMark);
console.log(totalMark);

// Redeclaration

console.log("******Re-Declaration*********");

var physicsMark = 98;
//let chemistryMark = 95; // Compile time error
//let mathsMark = 98;     // Compile time error
//const totalMark = 100;  // Compile time error
console.log(physicsMark);
console.log(chemistryMark);
console.log(mathsMark);
console.log(totalMark);

// Reassignment

console.log("******Reassignent*********");

physicsMark = 95;
chemistryMark = 97;
mathsMark = 99
//totalMark = 105; //TypeError: Assignment to constant variable.

console.log(physicsMark);
console.log(chemistryMark);
console.log(mathsMark);
console.log(totalMark); 



function scoping()
{
    console.log("******Scoping*******");
    var revaluationFee = 100 // Function Scope
    console.log("Revaluation Fee:" + revaluationFee);
    
    if(revaluationFee>=100)
    {
        let paperApply=8;         // Block Scope
        const maxPaperApply = 10; // Block Scope
        console.log("Arrear Applied Paper: " +paperApply); 
        console.log("Total Arrear Paper applicable for applying: " +maxPaperApply); 

    }
    else{
        let paperApply=3; // Block Scope
        const maxPaperApply = 5; // Block Scope
        console.log("Arrear Applied Paper: " +paperApply); 
        console.log("Total Arrear Paper applicable for applying: " +maxPaperApply); 
    }

    var revaluationFee = 75; // Function Scope
    console.log("Latest Revaluation Fee:" + revaluationFee);

     revaluationFee = 50; // Function Scope
    console.log("FInal Updated Revaluation Fee:" + revaluationFee);
}
scoping()


function hoisting()
{
    console.log("******Hoisting*******");

    
    console.log(hoistingvalue) // undefined
    var hoistingvalue = 100;

    console.log(hoistingvalue1) //Cannot access 'hoistingvalue1' before initialization
    let hoistingvalue1 = 100;

    console.log(hoistingvalue2) // Cannot access 'hoistingvalue2' before initialization
    const hoistingvalue2 = 100;

}
hoisting()