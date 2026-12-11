// This is for one foot at 1 meter

const units = {
    f: 0.000000000000001,
    p: 0.000000000001,
    n: 0.000000001,
    µ: 0.000001,
    m: 0.001,
    c: 0.01,
    d: 0.1,
    Base: 1,
    da: 10,
    h: 100,
    k: 1000,
    M: 1000000,
    G: 1000000000,
    T: 1000000000000,
    P: 1000000000000000,
};

const timeUnits = {
    ...units
};
const distanceUnits = {
    ...units
};

const weightUnits = {
    ...units
};

const prefix = {
    f: "femto",
    p: "pico",
    n: "nano",
    µ: "micro",
    m: "milli",
    c: "centi",
    d: "deci",
    Base: "",
    da: "deka",
    h: "hecto",
    k: "kilo",
    M: "mega",
    G: "giga",
    T: "tera",
    P: "peta"
};

function calculate(originalValue, originalUnit, targetUnit, unitType) {
    return Number(originalValue) *
        (unitType[originalUnit] / unitType[targetUnit]);
}

function calcTemp(tempInitial, originalUnit) {

    let tempCelsius;
    let tempFahrenheit;
    let tempKelvin;

    if (originalUnit === "C") {
        tempCelsius = tempInitial;
        tempFahrenheit = (9 / 5) * tempCelsius + 32;
        tempKelvin = tempCelsius + 273.15;
    }

    else if (originalUnit === "F") {
        tempFahrenheit = tempInitial;
        tempCelsius = (tempFahrenheit - 32) * (5 / 9);
        tempKelvin = tempCelsius + 273.15;
    }

    else if (originalUnit === "K") {
        tempKelvin = tempInitial;
        tempCelsius = tempKelvin - 273.15;
        tempFahrenheit = (9 / 5) * tempCelsius + 32;
    }

    return {
        Celsius: tempCelsius,
        Fahrenheit: tempFahrenheit,
        Kelvin: tempKelvin
    };
}

export { units, prefix, calculate, timeUnits, distanceUnits, weightUnits, calcTemp };