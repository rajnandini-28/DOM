const APIKey = "9e1ac06a6f72dc48dc80d70b4f040583";

var input = document.querySelector(".cityInput");
var btn = document.querySelector(".searchBtn");

var cityEl = document.querySelector(".city");
var tempEl = document.querySelector(".temp");
var descEl = document.querySelector(".desc");
var humidityEl = document.querySelector(".humidity");
var iconEl = document.querySelector(".icon");
var loadingEl = document.querySelector(".loading");

// Show weather on screen
function showData(data) {
    cityEl.innerText = data.name;
    tempEl.innerText = data.main.temp + "°C";
    descEl.innerText = data.weather[0].description;
    humidityEl.innerText = "Humidity: " + data.main.humidity + "%";

    var icon = data.weather[0].icon;
    iconEl.src = "https://openweathermap.org/img/wn/" + icon + "@2x.png";
}

// Fetch weather
function getWeather(city) {

    if (city == "") {
        alert("Enter city name");
        return;
    }

    loadingEl.style.display = "block";

    var url = "https://api.openweathermap.org/data/2.5/weather?q="
        + city +
        "&units=metric&appid=" + APIKey;

    fetch(url)
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {

            loadingEl.style.display = "none";

            if (data.cod != 200) {
                alert("City not found");
            } else {
                showData(data);
            }
        })
        .catch(function() {
            loadingEl.style.display = "none";
            alert("Error");
        });
}

// Button click
btn.onclick = function() {
    getWeather(input.value);
    input.value = "";
};

// Enter key
input.onkeypress = function(e) {
    if (e.key == "Enter") {
        getWeather(input.value);
        input.value = "";
    }
};

// Auto location
navigator.geolocation.getCurrentPosition(function(pos) {

    var lat = pos.coords.latitude;
    var lon = pos.coords.longitude;

    var url = "https://api.openweathermap.org/data/2.5/weather?lat="
        + lat +
        "&lon=" + lon +
        "&units=metric&appid=" + APIKey;

    fetch(url)
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            showData(data);
        });

});
