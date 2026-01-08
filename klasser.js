
//JS är i grunden inte objektorienterat men det går att skapa klasser
//och det finns en del Objekt-orienterad(OO) funktionalitet men inte allt

class Person{

    //Vi skapar properties genom konstruktorn och sätter deras värden
    constructor(name, email){
        this.Name = name;
        this.emai = email;
    }

    //Detta är en metod som vi skapar upp
    sayHello()
    {
        console.log("Hello" + this.Name);
    }

    
}

let person = new Person("Kalle", "kalle@gmail.com");

console.log(person.sayHello());