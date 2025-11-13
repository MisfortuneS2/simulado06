//com html

// Volume do barril (m³): Vb = [(π . h) / 12] . (2.y² + z²)
// Volume do cilindro (cm³): Vc=π.r². Hcil
// y= diametro maior
// z= diametro menor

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

let resposta = document.getElementById('resposta')

function principal(){
    let valorBarril = 20000
    let valorGarrafa = 0.02

    let tipo = document.getElementById('tipo').value
    let altura = Number(document.getElementById('altura').value)
    let diMaior = Number(document.getElementById('diMaior').value)
    let diMenor = Number(document.getElementById('diMenor').value)
    let raio = Number(document.getElementById('raio').value)
    let alturaGar = Number(document.getElementById('alturaGar').value)

    resposta.innerHTML = ``
    if(tipo === 'barril'){
        volBarril = calcularVolBarril(altura, diMaior, diMenor)
        custo = calcularCustoBarril(volBarril, valorBarril)

        resposta.innerHTML += `<br> O valor do vinho em barril é R$ ${custo.toFixed(2)}`
    }else if(tipo === 'garrafa'){
        volGarrafa = calcularVolGarrafa(raio, alturaGar)
        custo = calcularCustoGarrafa(volGarrafa, valorGarrafa)

    resposta.innerHTML += `<br> O valor do vinho em garrafa é R$ ${custo.toFixed(2)}`
    }else{
        resposta.innerHTML += `Tipo invalido, tente novamente.`
    }
}
