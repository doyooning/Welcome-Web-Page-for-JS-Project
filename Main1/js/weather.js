const API_KEY = "e4dd2ef690fd3b3df4bcedf9e2caa582";

function onGeoOk(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=37.5365632&lon=126.6519536&appid=e4dd2ef690fd3b3df4bcedf9e2caa582&units=metric`;
    fetch(url)
    .then((response) => response.json())
    .then((data) => {
        const city = document.querySelector("#weather span:first-child");
        const weather = document.querySelector("#weather span:last-child");
        city.innerText = data.name;
        weather.innerText = ` / ${data.weather[0].main} / ${Math.round(data.main.temp)} ℃`;
    });
}

function onGeoError() {
    alert("Can't find your location.");
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);
