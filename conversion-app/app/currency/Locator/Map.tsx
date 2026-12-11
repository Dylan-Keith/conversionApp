
'use client';

import { useEffect } from 'react';
//import { LeafletMap, TileLayer } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import * as L from 'leaflet';

import {autofill_currency} from '../../currency';

let lat;
let long;


export default function Map() {

    useEffect(() => {
        // Map initialization goes here
        const map = new L.Map('map', {
            center: [51.505, -0.09],
            zoom: 7
        });

        new L.TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        // Create popup
        const popup = new L.Popup();

        // Handle map clicks
        function onMapClick(e) {
            popup
                .setLatLng(e.latlng)
                .setContent("Current Destination")
                .openOn(map);

                const cl_location = e.latlng
                set_coords(parseFloat(cl_location?.lat), parseFloat(cl_location?.lng));

        }

        // Register click event
        map.on('click', onMapClick);

        return () => {
            map.off('click', onMapClick);
            map.remove();
        };


    }, []);

    return (
        <div
            id="map"
            style={{ height: '400px', width: '90%' }}
        />
    );
}

function set_coords(lat: number, long: number){
    
    console.log("latitude: " + lat + "\nlongitude: " + long);

    const coords = document.querySelector("#coords");

    if(long > 180 || long < -180){
        


        long = (long % 360); 
        if(long > 180){
            const rem = (long % 1);
            long = long - rem;
            //make it negative instead
            long = 360 - (long + rem);
            long = -(long);
        }
        else if(long < -180){
            const rem = (long % 1);
            long = long - rem;
            //make it positive, and small.
            long = 360 + (long + rem);
            long = (long);
        }

    }


    if(coords != null){
        coords.querySelector("#destination").textContent = "Selected Destination: ";
        coords.querySelector("#latitude").textContent = `latitude ${lat}`;
        coords.querySelector("#longitude").textContent = `longitude ${long}`;
    }


    return;
}


export function find_country(){

    const coords = document.querySelector("#coords");
    if(coords=== null){
        console.log("Nothing selected yet.")
        return;
    }
    else{

        //get the values from the ids lat and long.
        const lat_text = coords.querySelector ("#latitude")?.textContent;
        const long_text = coords.querySelector("#longitude")?.textContent;

        let lat = 0;
        let long = 0;

        console.log(lat_text.slice(8));
        console.log(lat_text.slice(9));

        lat = (parseFloat(lat_text.slice(8)));
        long = (parseFloat(long_text.slice(9)));

        console.log(lat);
        console.log(long);

        //const link = "http://api.geonames.org/countryCodeJSON?formatted=true&lat=47.03&lng=10.2&username=csci331t&style=full"

        const requestOptions = {
            method: 'GET',
        };

        let country;
        let country_code;

        fetch(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${long}&apiKey=38bee93e119b48b5a3c4c518428f2821`, requestOptions)
        .then(response => response.json())
        .then(result => {
            country = result.features[0].properties.country;
            country_code = result.features[0].properties.country_code;

            if(country === undefined){
                country = "The Seas";
                country_code = 'seas';
            }
            //console.log(country);
            modify_destination(country);
            //console.log(country_code.toString());
            autofill_currency(country_code.toString());
            //console.log(result);

        })
        .catch(error => console.log('error', error));


    }

}

function modify_destination(country){
    const coords = document.querySelector("#coords");

    let dest_text = coords.querySelector("#destination").innerHTML;


    coords.querySelector("#destination").innerHTML = "Selected Destination: " + country;

}



