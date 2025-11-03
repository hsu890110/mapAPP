
var map = L.map('map').setView([43.60036, 1.44168], 12);
        
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

//Fetch data
const url = 'https://data.toulouse-metropole.fr/api/explore/v2.1/catalog/datasets/stations-meteo-en-place/records?limit=77'

function processData(json){
    console.log(json);
    for (let i = 0; i < json.total_count; i++) {
        var name = json.results[i].id_nom;
        if (json.results[i].emission == "V") {
            var green_circle = L.circle([json.results[i].latitude, json.results[i].longitude], {color:'green', radius: 70.0} ).addTo(map);
            green_circle.bindPopup(name).openPopup();
        }
        if (json.results[i].emission == "N") {
            var red_circle = L.circle([json.results[i].latitude, json.results[i].longitude], {color:'red', radius: 70.0}).addTo(map);
            red_circle.bindPopup(name).openPopup();
        }
            
    }
}

fetch(url)
    .then(data => data.json())
    .then(processData)


