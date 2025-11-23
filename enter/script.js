document.getElementById("cityInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("searchBtn").click();
    }
});

document.getElementById("searchBtn").addEventListener("click", function () {
    const city = document.getElementById("cityInput").value.trim();
    const errorMessage = document.getElementById("errorMessage");
    const successMessage = document.getElementById("doneMessage");
    const cityName = document.getElementById("weatherLocation");
    const humidity = document.getElementById("humidity");
    const weatherImages = document.getElementById("weatherImages");
    const weatherDescription = document.getElementById("weatherDescription");
    const weatherDigit = document.getElementById("weatherDigit");
    const feelsLike = document.getElementById("feelsLike");
    const weatherLoading = document.getElementById("weatherLoading");

    if (!city) {
        errorMessage.classList.add("weather__search-error--active");
        successMessage.classList.remove("weather__search-done--active");
        return;
    }

    successMessage.classList.add("weather__search-done--active");
    errorMessage.classList.remove("weather__search-error--active");

    const url = `https://api.weatherapi.com/v1/current.json?key=229349a471ad498d9e985826251811&q=${city}&aqi=no`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            cityName.innerText = data.location.name;
            humidity.innerText = data.current.humidity + "%";

            weatherLoading.style.display = "block";
            weatherImages.onload = function () {
                weatherLoading.style.display = "none";
                console.log("Image loaded successfully");
            };
            document.querySelector(".weather__icon-container").style.display = "block";

            weatherImages.src = data.current.condition.icon;
            weatherDescription.innerText = data.current.condition.text;
            weatherDigit.innerText = Math.floor(data.current.temp_c) + "°C";
            feelsLike.innerText = Math.floor(data.current.feelslike_c) + "°C";

            document.getElementById("cityInput").value = "";
            successMessage.classList.remove("weather__search-done--active");

            document.getElementById("searchPage").style.display = "none";
            document.getElementById("weatherDetails").style.display = "block";

            document.getElementById("leftArrow").addEventListener("click", function () {
                document.getElementById("weatherDetails").style.display = "none";
                document.getElementById("searchPage").style.display = "block";
            });
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            errorMessage.classList.add("weather__search-error--active");
            successMessage.classList.remove("weather__search-done--active");
        });
});
