//sem html

function calcularVolBarril(altura, diMaior, diMenor){
    const pi = 3.14

    return ((pi * altura) / 12) * (2 * (diMaior * diMaior) + (diMenor * diMenor))
}

function calcularVolGarrafa(raio, alturaGar){
    const pi = 3.14

    return pi * (raio * raio) * alturaGar
}

function calcularCustoBarril(calcularVolBarril, valorBarril){
    return calcularVolBarril * valorBarril
}

function calcularCustoGarrafa(calcularVolGarrafa, valorGarrafa){
    return calcularVolGarrafa * valorGarrafa
}

function principal(){
    let valorBarril = 20000
    let valorGarrafa = 0.02

    let tipo = 'garrafa'
    let altura = 10
    let diMaior = 8
    let diMenor = 5
    let raio = 3
    let alturaGar = 7

    if(tipo === 'barril'){
        volBarril = calcularVolBarril(altura, diMaior, diMenor)
        custo = calcularCustoBarril(volBarril, valorBarril)

        console.log (`O valor do vinho em barril é R$ ${custo.toFixed(2)}`)
    }else if(tipo === 'garrafa'){
        volGarrafa = calcularVolGarrafa(raio, alturaGar)
        custo = calcularCustoGarrafa(volGarrafa, valorGarrafa)
    
    console.log (`O valor do vinho em garrafa é R$ ${custo.toFixed(2)}`)
    }else{
        console.log (`Tipo invalido, tente novamente.`)
    }
}

principal()