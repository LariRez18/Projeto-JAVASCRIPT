

const convertButton = document.querySelector('.convert-button')
const currencySelect = document.querySelector('.moeda-select')

function convertValues() {  

    const inputValue = document.querySelector('.input').value
    const valorDaMoedaToConvert = document.querySelector('.valor-da-moeda-to-convert')
    const valorDaMoedaConverted = document.querySelector('.valor-da-moeda')


    console.log(currencySelect.value)

    const realToday = 1 // O valor do real é 1, pois é a moeda base para conversão
    const dolarToday = 5.01 // Exemplo de valor do dólar 
    const euroToday = 5.87 // Exemplo de valor do euro  
    const libraToday = 6.77 // Exemplo de valor da libra
    const bitcoinToday = 371.936 // Exemplo de valor do bitcoin 


    if (currencySelect.value === 'Dólar') {
        valorDaMoedaConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputValue / dolarToday)
    }

    if (currencySelect.value === 'Euro') {
        valorDaMoedaConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputValue / euroToday)
    }

    if (currencySelect.value === 'Libra') {
        valorDaMoedaConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputValue / libraToday)
    }

    if (currencySelect.value === 'Bitcoin') {
        valorDaMoedaConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(inputValue / bitcoinToday)
    }

    valorDaMoedaToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputValue)


    console.log(convertedValue)
}

function changeCurrency() {
    const currencyName = document.getElementById('nome-da-moeda')
    const currencyImage = document.querySelector(".bandeira-dos-estados-unidos")

    if (currencySelect.value === 'Dólar') {
        currencyName.innerHTML = 'US$ Dólar Americano'
        currencyImage.src = './assets/Dolar.png'
    }

    if (currencySelect.value === 'Euro') {
        currencyName.innerHTML = '€ Euro'
        currencyImage.src = './assets/Euro.png'
    }
   
    if (currencySelect.value === 'Libra') {     
        currencyName.innerHTML = '£ Libra'
        currencyImage.src = './assets/Libra.png'
    }

    if (currencySelect.value === 'Bitcoin') {
        currencyName.innerHTML = '₿ Bitcoin'
        currencyImage.src = './assets/Bitcoin.png'
    }

    convertValues()
}

currencySelect.addEventListener('change', changeCurrency)
convertButton.addEventListener('click', convertValues)