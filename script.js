async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const apiKey = "bf67983639d299c50279b06e9e2ae606";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            throw new Error(data.message);
        }

        const icon = data.weather[0].icon;
        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
           
        `;

    } catch (error) {
        console.error(error);
        document.getElementById("weatherResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

