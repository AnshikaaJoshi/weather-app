let input=document.getElementById("cityInput");
let button=document.getElementById("searchBtn");
let cityName=document.getElementById("cityName");
let temperature=document.getElementById("temperature");
let description=document.getElementById("description");

button.addEventListener("click",function(){
    let city=input.value;
    let apiKey="2adbd14abee3d3ae61316dd7994ab611"

    let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        cityName.innerText = data.name;
        temperature.innerText = data.main.temp + "°C";
        description.innerText = data.weather[0].description;
    });

});