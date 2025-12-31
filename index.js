function getWeather() {
    let input = document.getElementById("cityInput");
    showWeather(input.value);
}

async function showWeather(city) {
    // API Setup
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'd79aaa0ad6msh9a1bcb9769327b8p112638jsn19da20a91402',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        displayWeather(result.name, result.main.temp);
    } catch (error) {
        console.log(error.message);
    }
}

function displayWeather(name, temp) {
    let resultDiv = document.getElementById("result");
    let weatherIcon = "";
    if (temp > 75) {
        weatherIcon = "☀️"; // Sunny
    } else {
        weatherIcon = "☁️"; // Cloudy
    }
    resultDiv.innerHTML = `
        <h2>${name}</h2>
        <h3>${temp} °F</h3>
        <div style="font-size: 50px; margin-top: 10px;">${weatherIcon}</div>
    `;
}