document.getElementById('fetchWeatherBtn').addEventListener('click', () => {
    const selectElement =document.getElementById('locationselect');
    const coordinate = selectElement.value.split(',');
    const latitude = coordinate[0];
    const longitude = coordinate[1];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

     fetch(url)
     .then(response=> response.json())
     .then(data => {
        const temperature = data.current.temperature_2m;
        const tempUnit = data.current_units.temperature_2m;
        const windSpeed = data.current_wind_speed_10m;
        const windUnit = data.current_units.wind_speed_10m;
        const readingTime =data.current.time;

        document.getElementById("temperature").textContent = `${temperature}`;
        document.getElementById('windValue').textContent = '${windSpeed}';
        document.getElementById('readingTime').textContent = 'readingTime';
     })
     .catch(error => {
        console.error(error);
        const resultDiv = document.getElementById('WeatherResult');
        resultDiv.innerHTML = "<p style='color: red; font-weight: bold;'>sorry error occur.</p>";
     });
    });

     
     