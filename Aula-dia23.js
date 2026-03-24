const prompt = require("prompt-sync")();

///////////////////// Exercicio 1 ///////////////////////


// function saudacao (){
//     return 'Olá, seja bem-vindo';
// }
// console.log(saudacao());


///////////////////// Exercicio 2 ///////////////////////////


// function mostrarNome (){
//     return 'Olá, ' + nome
// }

// let nome = prompt("Coloque seu nome aqui : ");

// console.log(mostrarNome());


////////////////////// Exercicio 3 //////////////////////////


// function somarNumeros() {
//     return n1 + n2
// }
// let n1 = Number(prompt("Coloque seu primeiro numero: "));
// let n2 = Number(prompt("Coloque seu segundo numero: "));

// console.log("sua soma deu " + somarNumeros());


////////////////////// Exercicio 4 ////////////////////////


// function multiNumero() {
//     return n1 * 2;
// }
// let n1 = Number(prompt("Coloque um numero: "));

// console.log("Seu numero dobrado fica: " + multiNumero());


////////////////////// Exercicio 5 /////////////////////////


// let n1 = Number(prompt("Coloque um numero:"));

// function ParOuImpar (){
//     if (n1 % 2 === 0){
//         console.log("O seu numero é par");
//     }
//     else {
//         console.log("O seu numero é ímpar");
//     }
// }

// console.log(ParOuImpar ());


///////////////////////// Exercicio 6 //////////////////////


// let n1 = Number(prompt("Coloque seu primeiro numero: "));
// let n2 = Number(prompt("Coloque seu segundo numero: "));

// function maiorNumber () {
//     if (n1 < n2){
//         console.log("Seu segundo numero e o maior");
//     }
//     else if (n1 > n2){
//         console.log("Seu primeiro numero e o maior");
//     }
// }

// console.log(maiorNumber())


//////////////////// Exercicio 7 ////////////////////


// let n1 = Number(prompt("coloque seu primeiro numero: "));
// let n2 = Number(prompt("coloque seu segundo numero: "));
// let n3 = Number(prompt("coloque seu terceiro numero: "));

// let somaNumber = n1 + n2 + n3;

// function media () {
//     return somaNumber / 3;
// }

// console.log("Sua media e de: " + media ());


//////////////////// Exercicio 8 ////////////////////


// function convertorCelsius () {
//     return (Cel * 1.8) + 32
// }

// let Cel = Number(prompt("Coloque um valor em Celsius: "))

// console.log("Seu valor convertido em Fahrenheit e de: " + convertorCelsius())


//////////////////// Exercicio 9 ////////////////////


// function contador () {
//     for (let i = 1; i <= n1; i++){
//         console.log(i);
//     }
// }
// let n1 = Number(prompt("Defina um numero: "));
// console.log(contador())



/////////////////// Exercicio 10 ////////////////////


function tabuada () {
    for (let i = 1; i <= 10; i++){
        console.log(n1 + " x " + i + " = " + n1*i)
    }
}
let n1 = Number(prompt("Digite um numero: "))

console.log("Está e a tabuada do seu numero: " + tabuada ())