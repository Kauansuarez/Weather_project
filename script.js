
const APIkeyImage ="FDyzttQu8JjXAEnQZ0WPKXaGHboGYyufOzc5at9zad4";
const APIkey = "aa76fde83bf769cb5f1b417874103c48";
const CountryAPI = "https://flagsapi.com/";

const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temperature");
const countryElement = document.querySelector("#country");
const descriptionElement = document.querySelector("#description");
const wheaterIconElement = document.querySelector("#weather-icon");
const humidityElement = document.querySelector("#humidity-span");
const windElement = document.querySelector("#wind-span");
const erroElement = document.querySelector("#error-mensagem")

const setBackgroundImage = async (city) => {
    const url = `https://api.unsplash.com/search/photos?query=${city}&client_id=${APIkeyImage}&orientation=landscape`;
    const res = await fetch(url);
    const data = await res.json();
    return data;
};

const updateBackgroundImage = async (city) => {
    const data = await setBackgroundImage(city);
    if (data.results.length > 0) {
        const imageUrl = data.results[0].urls.regular;
        document.body.style.backgroundImage = `url(${imageUrl})`;
    }
   
}



const getWeatherData = async (city) => {
    const APIURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIkey}&lang=pt_br`;
    const res = await fetch(APIURL);
    const data = await res.json();

  
    if(cityInput.value === ""){
        erroElement.innerText =  ("O campo de texto está vazio, digite o nome da localização.");
        return;
    }

    if (/[^a-zA-Z\s]/.test(city)) {
        erroElement.innerText = "Por favor, digite apenas letras no nome localizaçao.";
        return;
    }
    if (data.cod != 200) {
        erroElement.innerText = "Localização inválida ou inexistente! tente novamente.";
        document.getElementById("weatherData").classList.add("hidden");
    }
    

    return data;
    
};
const showWeatherData = async (city) => {
  const data = await getWeatherData(city);
    
  cityElement.innerText = data.name;
  tempElement.innerText = `${Math.round(data.main.temp)}°C`;
  humidityElement.innerText = `${data.main.humidity}%`;
  countryElement.src = `${CountryAPI}${data.sys.country}/flat/64.png`;
  descriptionElement.innerText = data.weather[0].description;
  wheaterIconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
  humidityElement.innerText = `${data.main.humidity}%`;
  windElement.innerText = `${data.wind.speed} km/h`;
  

  document.getElementById("weatherData").classList.remove("hidden");
  document.getElementById("weatherData").classList.add("fade-in");

    
}


searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    const city = cityInput.value;
    
    erroElement.innerText = "";

    

    showWeatherData(city);
    updateBackgroundImage(city);
});
