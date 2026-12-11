"use client";

import React, { useState } from "react";

//import "../base/base.css";
import "../currency.css";


import '../../currency.js';
import { convertCurrencyDynamic, cur_types } from '../../currency.js';
//import { useState } from "react";

import Map from "./Map";
import {find_country} from "./Map";

//import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
//import Locator from './Locator/page.js';

import { useRouter } from "next/navigation";


export default function Locator() {
    //let from_currency = "";
    //let to_currency = "";

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.target);
    
    // Convert all form fields into a plain JS object
        const data = Object.fromEntries(formData.entries());

        console.log(data);

        convertCurrencyDynamic(data.value, data.from_currency, data.to_currency);

        //const from_currency = (document.querySelector('[name="from_currency"]') as HTMLSelectElement).value;
        //const to_currency = (document.querySelector('[name="to_currency"]') as HTMLSelectElement).value;
        //const value = (document.querySelector('[name="value"]') as HTMLInputElement).value;
        //convertCurrency(value, from_currency, to_currency);
    }
    const router = useRouter();


return(


    <div>
        <div id="redirect"><button id="redirect-btn" onClick={() => router.push("../currency")}>Basic_conversion</button></div>
        <main id="main">
            <h1>Dynamic Currency Conversion</h1>
            <h2>Choose Destination: </h2>
            <Map />
            <div id="mapControls">
                <div id="coords">
                    <div id="destination"> </div>
                    <div id="latitude"> </div>
                    <div id="longitude"> </div>
                </div>
                <button onClick={find_country}>Find Country</button>
            </div>

            <br />

            <br />

            <div id="mainText">

            <form onSubmit={handleSubmit}>
                

                <label>Convert From: </label>
                    <select name="from_currency" className="hover-effect">
                        {Object.entries(cur_types).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}


                    </select>

                <label>Convert to: </label>
                    <input type="text" name="to_currency" className="hover-effect">
                        {/* {Object.entries(cur_types).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))} */}
                    </input>

                        <br />
                <label>Enter your value: </label>
                <input type="number" name="value" />

                    <br />
                
                <button type="submit">
                    Calculate
                </button>
            </form>
            
            <div id="result_div"><p id="result"></p></div>
            
            </div>

        </main>
    </div>
);
}

