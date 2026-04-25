// weather-script.js

const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
const weatherApiUrl = 'https://api.openweathermap.org/data/2.5/weather';
const forecastApiUrl = 'https://api.openweathermap.org/data/2.5/forecast';

function fetchWeather(city) {
    fetch(`${weatherApiUrl}?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => displayWeather(data))
        .catch(error => handleError(error));
}

function fetchForecast(city) {
    fetch(`${forecastApiUrl}?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => displayForecast(data))
        .catch(error => handleError(error));
}

function displayWeather(data) {
    const { name, main, wind } = data;
    console.log(`Current weather in ${name}:`);
    console.log(`Temperature: ${main.temp}°C`);
    console.log(`Humidity: ${main.humidity}%`);
    console.log(`Wind Speed: ${wind.speed} m/s`);
}

function displayForecast(data) {
    console.log(`5-day forecast:`);
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        console.log(`Date: ${date.toLocaleDateString()}, Time: ${date.toLocaleTimeString()}, Temp: ${item.main.temp}°C`);
    });
}

function handleError(error) {
    console.error('Error fetching weather data:', error.message);
}

// Event listener for user search
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    fetchWeather(city);
    fetchForecast(city);
});

// Note: Be sure to set up the HTML/input elements to utilize this script properly