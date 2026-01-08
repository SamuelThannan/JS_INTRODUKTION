
let numbers = [1,4,8,33,28,55,78,90,124,2];

//Ta fram alla tal mellan 5 och 60 med ett filter
//sortera så att minsta talet kommer först dvs ascending

let numbers_5_60_asc = numbers
                        .filter(number => number >= 5 && number <= 60)
                        .sort((a,b) => a-b); //Vi kan vända på sorteringsordningen genom att skriva b-a 
                                            //för att få descending

numbers_5_60_asc.forEach(num =>{
    console.log(num);
});



//Ta fram alla tal som är mellan 20 och 50 sortera på hösta talet först dvs descending
let numbers_20_50_desc = numbers
                        .filter(num => num >= 20 && number <= 50)
                        .sort((a,b) => b-a);

numbers_20_50_desc.forEach(n => {
    console.log(n);
});

//Map kommer vi att använda mycket när vi lär oss React. Ni kommer då få många exempel på hur det används

let numbersMappedValue = numbers.map(n => n * 2);

numbersMappedValuesDoubled.forEach(n => {
    console.log(n);
});