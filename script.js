const api="https://api.openweathermap.org/data/2.5/weather?q=";
const key="f114f3ade79cff0face27d430d5fcb67";

const CITY = document.querySelector("#city");
const searchBtn = document.querySelector("#search2");

async function check (city){
    let promise = await fetch (api+ city + `&appid=${key}`);

    let data = await promise.json();
    console.log(data);
    document.querySelector("#wind").innerHTML = Math.floor(data.wind.speed) + "km/h";   
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#temperature").innerHTML = Math.floor(data.main.temp-273.15) + "°C";
    document.querySelector("#city-name").innerHTML = data.name;
    if(data.weather[0].main == "Clouds"){
        document.querySelector("#icon").src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Rain"){
        document.querySelector("#icon").src = "images/rain.png";
    }
    else if(data.weather[0].main == "Clear"){
        document.querySelector("#icon").src = "images/clear.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        document.querySelector("#icon").src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        document.querySelector("#icon").src = "images/mist.png";
    }
    else if(data.weather[0].main == "Snow"){
        document.querySelector("#icon").src = "images/snow.png";
    }
}

searchBtn.addEventListener("click", ()=>{
    check(CITY.value);
});