// console.log("helllo world");

const  form = document.querySelector("#form");
const city = document.querySelector("#city-input");
const card = document.querySelector(".card");



form.addEventListener("submit" ,(eve)=>{
    eve.preventDefault()
   axios(`http://api.weatherapi.com/v1/current.json?key=b4db485d7c4c485fa6d84351232508&q=${city.value}&aqi=no`).then((res)=>{
    card.innerHTML += `<div class="weather-box " id="weather-box">
        <h2 id="city-name">${res.data.location.country} City  ${res.data.location.name} </h2>
        <img id="weather-icon" src="${res.data.current.condition.icon}" alt="Weather Icon" />
        <p id="temperature">${res.data.current.temp_c}°C</p>
        <p id="description">${res.data.current.condition.text}</p>`
    console.log(res.data);
   }).catch((err)=>{
    console.log(err);
   })

})
