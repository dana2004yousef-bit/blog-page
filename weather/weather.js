const API_KEY = "YOUR_API_KEY_HERE";
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const USE_MOCK_DATA = true;

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");
const forecastSection = document.getElementById("forecastSection");
const forecastRow = document.getElementById("forecastRow");
const recentList = document.getElementById("recentList");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");

const mockWeatherData = {
    "london": { name: "London", main: { temp: 15, feels_like: 13, humidity: 72, pressure: 1015 }, weather: [{ description: "غيوم كثيفة", icon: "04d" }], wind: { speed: 5.1 } },
    "gaza": { name: "Gaza", main: { temp: 28, feels_like: 30, humidity: 65, pressure: 1010 }, weather: [{ description: "سماء صافية", icon: "01d" }], wind: { speed: 3.2 } },
    "tokyo": { name: "Tokyo", main: { temp: 22, feels_like: 21, humidity: 55, pressure: 1018 }, weather: [{ description: "غيوم قليلة", icon: "02d" }], wind: { speed: 4.0 } },
    "paris": { name: "Paris", main: { temp: 18, feels_like: 17, humidity: 60, pressure: 1020 }, weather: [{ description: "مطر خفيف", icon: "10d" }], wind: { speed: 6.5 } },
    "new york": { name: "New York", main: { temp: 20, feels_like: 19, humidity: 58, pressure: 1012 }, weather: [{ description: "غائم جزئياً", icon: "03d" }], wind: { speed: 7.2 } }
};

const mockForecastData = [
    { day: "الاثنين", temp: 22, low: 15, icon: "01d" },
    { day: "الثلاثاء", temp: 20, low: 14, icon: "02d" },
    { day: "الأربعاء", temp: 18, low: 12, icon: "10d" },
    { day: "الخميس", temp: 24, low: 16, icon: "01d" },
    { day: "الجمعة", temp: 21, low: 13, icon: "03d" }
];

async function getWeather(city) {
    if (USE_MOCK_DATA) {
        const key = city.toLowerCase().trim();
        const data = mockWeatherData[key];
        if (!data) throw new Error("لم يتم العثور على المدينة - جرب: Gaza, London, Paris, Tokyo, New York");
        await new Promise(r => setTimeout(r, 800));
        return data;
    }
    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ar`;
    const response = await fetch(url);
    if (response.status === 404) throw new Error("لم يتم العثور على المدينة");
    if (!response.ok) throw new Error("فشل جلب بيانات الطقس");
    return await response.json();
}

function displayWeather(data) {
    const icon = data.weather[0].icon;
    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°`;
    description.textContent = data.weather[0].description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;
    weatherCard.style.display = "block";

    // تغيير الخلفية حسب الطقس
    updateBackground(icon);
}

async function displayForecast(city) {
    let forecast = [];
    if (USE_MOCK_DATA) {
        forecast = mockForecastData;
    } else {
        const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ar`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("فشل جلب التوقعات");
        const data = await res.json();
        const seenDays = new Set();
        forecast = data.list.filter(item => {
            const day = item.dt_txt.split(" ")[0];
            if (seenDays.has(day)) return false;
            seenDays.add(day);
            return true;
        }).slice(0, 5).map(item => ({
            day: new Date(item.dt * 1000).toLocaleDateString("ar", { weekday: "long" }),
            temp: Math.round(item.main.temp_max),
            low: Math.round(item.main.temp_min),
            icon: item.weather[0].icon
        }));
    }

    forecastRow.innerHTML = forecast.map(item => `
        <div class="forecast-item">
            <div class="day">${item.day}</div>
            <img class="forecast-icon" src="https://openweathermap.org/img/wn/${item.icon}@2x.png" alt="">
            <div class="forecast-temp">${item.temp}°</div>
            <div class="forecast-low">${item.low}°</div>
        </div>
    `).join("");
    forecastSection.style.display = "block";
}

async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showError("من فضلك اكتب اسم المدينة");
        return;
    }
    showLoading();
    try {
        const data = await getWeather(city);
        displayWeather(data);
        await displayForecast(city);
        saveSearch(city);
        loadRecentSearches();
    } catch (error) {
        showError(error.message);
        weatherCard.style.display = "none";
        forecastSection.style.display = "none";
    } finally {
        hideLoading();
    }
}

searchBtn.addEventListener("click", searchWeather);
cityInput.addEventListener("keydown", e => {
    if (e.key === "Enter") searchWeather();
});

function saveSearch(city) {
    let searches = JSON.parse(localStorage.getItem("recentSearches")) || [];
    searches = searches.filter(s => s.toLowerCase() !== city.toLowerCase());
    searches.unshift(city);
    searches = searches.slice(0, 8);
    localStorage.setItem("recentSearches", JSON.stringify(searches));
}

function loadRecentSearches() {
    const searches = JSON.parse(localStorage.getItem("recentSearches")) || [];
    if (!searches.length) {
        recentList.innerHTML = "<p>لا توجد عمليات بحث بعد</p>";
        return;
    }
    recentList.innerHTML = searches.map(city =>
        `<button class="recent-btn" onclick="quickSearch('${city}')">${city}</button>`
    ).join("");
}

function quickSearch(city) {
    cityInput.value = city;
    searchWeather();
}

function showLoading() {
    loading.style.display = "block";
    weatherCard.style.display = "none";
    forecastSection.style.display = "none";
    errorMessage.style.display = "none";
}
function hideLoading() { loading.style.display = "none"; }
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
}

// تغيير الخلفية حسب حالة الطقس - صور حقيقية
function updateBackground(icon) {
    let image = "";
    if (icon.includes("01")) {
        // صافي - شمس
        image = "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=2000&auto=format&fit=crop";
    } else if (icon.includes("02") || icon.includes("03") || icon.includes("04")) {
        // غيوم
        image = "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=2000&auto=format&fit=crop";
    } else if (icon.includes("09") || icon.includes("10")) {
        // مطر
        image = "https://images.unsplash.com/photo-1428592953211-077101b2021b?q=80&w=2000&auto=format&fit=crop";
    } else if (icon.includes("11")) {
        // عاصفة رعدية
        image = "https://images.unsplash.com/photo-1605727216801-e27e6d5e7f3a?q=80&w=2000&auto=format&fit=crop";
    } else if (icon.includes("13")) {
        // ثلج
        image = "https://images.unsplash.com/photo-1418985991508-e47386d96a71?q=80&w=2000&auto=format&fit=crop";
    } else {
        image = "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=80&w=2000&auto=format&fit=crop";
    }
    document.body.style.backgroundImage = `url('${image}')`;
}

loadRecentSearches();