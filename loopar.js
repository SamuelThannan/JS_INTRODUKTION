
let myArray = [1,2,4,8,2];

console.log(myArray[1]);

//Finns olika sätt att skapa loopar i JS. Detta är ett av de vanligaste
for(let number of myArray)
{
    console.log(number);
}

//Detta är lite mer modern syntax men funkar på samma sätt
myArray.forEach(number => 
{
    console.log(number);
});


//While loopen fungerar på exakt samma sätt som i C#
let index = 0;

while(index < myArray.length)
{
    console.log(myArray[index]);
}


let myNumbers = ["1","2","3","4","5"];

myNumbers.forEach(x =>
{
    console.log(x);
});