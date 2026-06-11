const API_KEY = "feeb107d91e3428990781233261006"

const cityInput=document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn")

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temparature = document.getElementById("temparature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition")

async function fetchWeather(city){

    try{
         error.textContent= "";
         weatherCard.classList.add("hidden");
         loading.classList.remove("hidden");

         const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`);
         
            if(!response.ok)
            {
                throw new Error("City not found");
            }

            const data = await response.json();

            displayWeather(data);
          } 
          catch (err)
          {
             error.textContent= err.message;
          }   
      finally 
      {
        loading.classList.add("hidden");
      }
}


     function displayWeather(data){

        cityName.textContent= data.location.name;
        temparature.textContent = data.current.temp_c;
        humidity.textContent  = data.current.humidity;
        wind.textContent = data.current.wind.kph;

        condition.textContent= data.current.condition.text;

        weatherCard.classList.remove("hidden");
     }

     searchBtn.addEventListener("click",() => {

        const city = cityInput.value.trim();
        if(!city)
        {
            error.textContent = "Please enterr a city name";
            return;
        }
        fetchWeather(city);

     });

     cityInput.addEventListener("keypress",(e)=>{
        if(e.key === "Enter"){
            searchBtn.click();
        }
     });