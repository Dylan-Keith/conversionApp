
'use client';

import { useEffect } from 'react';
//import { LeafletMap, TileLayer } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import * as L from 'leaflet';

let lat;
let long;


export default function Map() {

    useEffect(() => {
        // Map initialization goes here
        const map = new L.Map('map', {
            center: [51.505, -0.09],
            zoom: 13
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
                .setContent("You clicked the map at " + e.latlng.toString())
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


    return;
}
