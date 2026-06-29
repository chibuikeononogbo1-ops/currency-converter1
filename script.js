const amountInput = document.querySelector('.amountInput')
const fromCurrency = document.querySelector('.fromCurrency')
const toCurrency = document.querySelector('.toCurrency')
const resultBox = document.querySelector('.result-box')
const rateText = document.querySelector('.rate-text')
const swapBtn = document.querySelector('.swap-btn')

//convert currency
const rates = {
    USD: { EUR: 0.86, NGN:1600, GBP:0.75, DIN: 1200, USD: 1},
    EUR: { USD: 1.18, NGN:1900, GBP:0.90, DIN: 1300, EUR: 1},
    GBP: { EUR: 1.86, NGN:1950, USD:2.30, DIN: 1400, GBP: 1},
    DIN: { EUR: 2.86, NGN:2600, GBP:0.95, USD: 1200, DIN: 1},
    NGN: { EUR: 0.40, USD:0.60, GBP:0.20, DIN: 0.18, NGN: 1},
};

function convertCurrency() {
    const amountVal = parseFloat(amountInput.value) || 0;
    const from = fromCurrency.value.toUpperCase();
    const to = toCurrency.value.toUpperCase();

    
if (!amountVal || amountVal <= 0){
    resultBox.innerText = 'Enter an amount';
    return
}

    
    if (rates[from] && rates[to]) {
    const rate = rates[fromCurrency.value][toCurrency.value];
    console.log(amountVal);



    const convertedAmount = amountVal * rate;

    rateText.textContent = `1 ${from} = ${rate} ${to}`;
    resultBox.textContent = `${convertedAmount.toFixed(2)} ${to}`;
} else {
    resultBox.textContent = `0.00`;
};



}

amountInput.addEventListener('input', function (event){
    convertCurrency();
});
fromCurrency.addEventListener('change', function (event) {
    convertCurrency();
});
toCurrency.addEventListener('change', function (event) {
    convertCurrency();
});

convertCurrency()
//swap currencies
swapBtn.addEventListener('click', () =>{
   const temp =fromCurrency.value;
   fromCurrency.value = toCurrency.value;
   toCurrency.value = temp
   convertCurrency();
});


// //Real conversion
// amountInput.addEventListener("input", convertCurrency);
// fromCurrency.addEventListener("change", convertCurrency);
// toCurrency.addEventListener("change", convertCurrency);

// convertCurrency()




