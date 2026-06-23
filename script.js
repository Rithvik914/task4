const API_KEY = "3c9a02c9274f41c4b4970746262306";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city){
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (event) => {

    if(event.key === "Enter"){
        const city = cityInput.value.trim();

        if(city){
            getWeather(city);
        }
    }
});

async function getWeather(city){

    weatherResult.innerHTML = "<p>Loading...</p>";

    try{

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
        );

        const data = await response.json();

        if(data.error){
            throw new Error(data.error.message);
        }

        displayWeather(data);

    }
    catch(error){

        weatherResult.innerHTML = `
            <p class="error">
                ${error.message}
            </p>
        `;
    }
}

function displayWeather(data){

    weatherResult.innerHTML = `
        <div class="weather-card">

            <h2>
                ${data.location.name},
                ${data.location.country}
            </h2>

            <img
                src="${data.current.condition.icon}"
                alt="Weather Icon"
            >

            <p>
                🌡 <strong>Temperature:</strong>
                ${data.current.temp_c} °C
            </p>

            <p>
                💧 <strong>Humidity:</strong>
                ${data.current.humidity}%
            </p>

            <p>
                🌬 <strong>Wind Speed:</strong>
                ${data.current.wind_kph} km/h
            </p>

            <p>
                ☁ <strong>Condition:</strong>
                ${data.current.condition.text}
            </p>

            <p>
                🕒 <strong>Local Time:</strong>
                ${data.location.localtime}
            </p>

            <p>
                🌍 <strong>Region:</strong>
                ${data.location.region}
            </p>

        </div>
    `;
}