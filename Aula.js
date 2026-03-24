function calcularImc (peso, altura) {
    return peso / Math.pow(altura/2);
}

let imc = calcularImc(61, 1.80)
let classificacao = calcularImc(imc)

function classificarImc (imc){
    if (imc < 18.5){
        return 'Abaixo do peso';
    }
    else if (imc >= 18.5 && imc < 25){
        return 'Peso Normal';
    }
    else if(imc >= 25 && imc < 30){
        return 'Acima do peso';
    }
    else if (imc >=30 && imc < 40){
        return 'Obeso';
    }
    else{
        return'Obsedade Grave';
    }
}

(function () {
    const peso = 75;
    const altura = 1.75;

    const imc = calcularImc(peso,altura);
    console.log(classificarImc(imc));
    
})