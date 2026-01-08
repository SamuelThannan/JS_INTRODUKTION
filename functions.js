
//Detta är den äldre syntaxen för att skapa en funktion
function calculateAdd(val1, val2)
{
    return val1+val2;
}

console.log(calculateAdd(1,2));

function calculateCallback(val1,val2)
{
    return val1*val2;
}

let result = calculateCallback(calculateAdd(1,12), 3);

console.log(result);


//Detta är den moderna syntaxen för att skapa en funktion. Används
//mestadels i moderna applikationer. Används i React. Kallas även för Arrow function

const calculateSub = (value1, value2) => {

    return value1-value2;

}

console.log(calculateSub(8,1));