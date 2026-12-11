
import countryToCurrency, { Currencies, Countries } from "country-to-currency";

export const cur_types = {
    usd: 'United States Dollar',
    cad: 'Canadian Dollar',
    eur: 'Euro',
    gbp: 'British Pound',
    inr: 'Indian Rupee',
    jpy: 'Japanese Yen',
    cny: 'Chinese Yuan',
    chf: 'Swiss Franc',
    XAU: 'Gold',
    XAG: 'Silver'
}

export function convertCurrency(value, fromCurrency, toCurrency) {
    if(value === "" || fromCurrency === "" || toCurrency === "") {
        alert("Please fill in all fields.");
        //print out please fill in all fields to the page
        document.getElementById("result").innerHTML = "Please fill in all fields.";
        return;
    }
    if(fromCurrency === toCurrency) {
        const results = document.getElementById("result");
        //document.getElementById("result").innerHTML;
        
        results.innerHTML = "Please select different currencies. Result is just what you entered.";
        results.innerHTML += "<br /> Result: " + value + " " + cur_types[toCurrency];

        return;
    }


    else{


        //just state each of the values in the html page
        const result_element = document.getElementById("result");
        
        result_element.innerHTML = "Converting " + value + " " + cur_types[fromCurrency] + " to " + cur_types[toCurrency] + "...";

        //convert the value to a number
        const numValue = parseFloat(value);

        const api = "https://api.frankfurter.dev";

        let result = fetch(`${api}/v2/rate/${fromCurrency}/${toCurrency}`)
            .then((r) => r.json())
            .then((d) => (numValue * d.rate).toFixed(2));

        console.log("Result: " + result + " " + cur_types[toCurrency]);
        //result.value = result;

        if(toCurrency === "XAU" || toCurrency === "XAG"){
            result.then((r) => {
                result_element.innerHTML += "<br />Result: " + r + "t oz " + cur_types[toCurrency];
            });
        }
        else{
            result.then((r) => {
                result_element.innerHTML += "<br />Result: " + r + " " + cur_types[toCurrency];
            });
        }



        //result_element.innerHTML += "Result: " + result + " " + cur_types[toCurrency];


    }

};

export function convertCurrencyDynamic(value, fromCurrency, toCurrency) {
    if(value === "" || fromCurrency === "" || toCurrency === "") {
        alert("Please fill in all fields.");
        //print out please fill in all fields to the page
        document.getElementById("result").innerHTML = "Please fill in all fields.";
        return;
    }
    if(fromCurrency === toCurrency) {
        const results = document.getElementById("result");
        //document.getElementById("result").innerHTML;
        
        results.innerHTML = "Please select different currencies. Result is just what you entered.";
        results.innerHTML += "<br /> Result: " + value + " " + cur_types[toCurrency];

        return;
    }


    else{
        if(toCurrency === "XAU"){
            convertCurrency(value, fromCurrency, toCurrency);
            return;
        }


        //just state each of the values in the html page
        const result_element = document.getElementById("result");
        
        
        result_element.innerHTML = "Converting " + value + " " + cur_types[fromCurrency] + " to " + toCurrency + "...";

        //convert the value to a number
        const numValue = parseFloat(value);

        const api = "https://api.frankfurter.dev";

        let result = fetch(`${api}/v2/rate/${fromCurrency}/${toCurrency}`)
            .then((r) => r.json())
            .then((d) => (numValue * d.rate).toFixed(2));

        console.log("Result: " + result + " " + toCurrency);
        //result.value = result;

        result.then((r) => {
            result_element.innerHTML += "<br />Result: " + r + " " + toCurrency;
        });

        //result_element.innerHTML += "Result: " + result + " " + cur_types[toCurrency];


    }

};



export function autofill_currency(country_code){
    let currency;

    if(country_code === "seas"){
        currency = "XAU";
    }
    else{
        country_code = country_code.toUpperCase();
        currency = countryToCurrency[`${country_code}`];

    }

    document.querySelector('input[name="to_currency"]').value = currency;
    return;

}

