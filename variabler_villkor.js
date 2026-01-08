
//Detta blir en global variabel som har ett större scope än om den deklareras med let
var globalValue =1;

if(globalValue==1)
{
    globalValue++;

    //Denna variabel lever bara i if-satsen
    let localValue = 2;
}
//Detta villkor kollar även att datatypen är samma
else if(globalValue===1)
{

}
//Detta kommer att fungera
console.log(globalValue);

//Detta kommer inte att fungera 
console.log(localValue);

//Detta är tredje sättet att skapa upp värden i JS
//Används på ett annat sätt i JS än i C#
const constantValue = 3;