function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

const quotes = {
  day: [
    "Every cloud has a silver lining ☁️",
    "Let the sunshine drive your worries away ☀️",
    "Bright skies, bright mind 🌞",
    "The sun always shines above the clouds ☁️☀️",
    "Today’s a good day to shine! ✨",
    "When the sun is out, so is your smile 🌻",
  ],
  night: [
    "Even storms make flowers grow 🌧️🌸",
    "Stars shine brightest in the darkest night 🌌",
    "Let the calm night heal your restless soul 🌙",
    "The moon reminds us that darkness can be beautiful 🌕",
    "Dreams sparkle under starlit skies 🌠",
    "Peace begins where the night starts 🌃",
  ],
  rain: [
    "Rain is nature’s way of washing worries away 🌧️",
    "Umbrella up, spirits up ☔",
    "Rain today, bloom tomorrow 🌸",
    "Let the rain sing you a lullaby 🎶",
    "Sometimes you just need a good rain to feel alive 💧",
    "When it rains, look for rainbows 🌈",
  ],
  cloudy: [
    "The sky wears its softest blanket today ☁️",
    "Clouds are just the sky’s daydreams 🌥️",
    "Behind every cloud, there’s a story waiting to shine ☀️",
    "Cloudy days make cozy hearts ☕",
    "Grey skies are just the prelude to light 🎶",
    "Even clouds can’t dim your inner glow 🌤️",
  ],
  sunny: [
    "The sunshine feels like a warm hug 🌞",
    "Let’s chase the sun and smiles today ☀️",
    "Be the sunshine in someone’s cloudy day 🌻",
    "Shine bright — even the sky is rooting for you 💛",
    "Every sunrise is a new chapter 🌅",
    "Stay golden and keep glowing ✨",
  ],
  storm: [
    "Every thunder reminds you of your strength ⚡",
    "Storms don’t last forever ⛈️",
    "Be fierce like lightning, and grounded like rain ⚡🌧️",
    "After every storm comes a calm 🌤️",
    "Strong winds make stronger roots 🌪️",
    "Sometimes chaos brings clarity 💨",
  ],
  snow: [
    "Snowflakes are kisses from the sky ❄️",
    "Let it snow, let it glow ⛄",
    "Each snowflake reminds us that uniqueness is beautiful 🤍",
    "Cold hands, warm heart ❤️",
    "Winter whispers peace in white tones 🌨️",
    "In the stillness of snow, beauty speaks ❄️",
  ],
  fog: [
    "Even when the path is unclear, keep moving 🌫️",
    "Fog is the earth’s way of slowing time ☁️",
    "Clarity is born from calmness 🌬️",
    "In the fog, find your focus 🌫️",
    "Sometimes mystery makes life magical ✨",
  ],
  windy: [
    "Let your worries blow away with the wind 💨",
    "Change is in the air 🌬️",
    "Breathe in courage, exhale fear 🌾",
    "Winds may shake you, but they also make you stronger 🌪️",
    "Fly with the wind, not against it 🌤️",
  ],
};

function newQuote(weather) {
  const hour = new Date().getHours();
  let category = "day";

  if (hour >= 18 || hour < 6) category = "night";
  if (weather) {
    const w = weather.toLowerCase();
    if (w.includes("rain")) category = "rain";
    else if (w.includes("storm") || w.includes("thunder")) category = "storm";
    else if (w.includes("snow")) category = "snow";
    else if (w.includes("fog") || w.includes("mist")) category = "fog";
    else if (w.includes("wind")) category = "windy";
    else if (w.includes("cloud")) category = "cloudy";
    else if (w.includes("sun") || w.includes("clear")) category = "sunny";
  }

  const list = quotes[category] || quotes.day;
  const quote = list[Math.floor(Math.random() * list.length)];
  document.getElementById("quote").innerText = `"${quote}"`;
}

document
  .getElementById("newQuoteBtn")
  .addEventListener("click", () => newQuote());

const getWeather = async () => {
  const city =
    document.getElementById("cityInput").value || "Raipur, Chhattisgarh";
  const url = `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${city}&days=5`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "9227900824msh2f416cc63612be8p1dd2fbjsn3085e2fe5a95",
      "x-rapidapi-host": "weatherapi-com.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error("Weather data not found!");
    const data = await response.json();

    document.getElementById("cityName").innerText = data.location.name;
    document.getElementById("temperature").innerText = `${data.current.temp_c}°C`;
    document.getElementById("condition").innerText =data.current.condition.text;
    document.getElementById("feels_like").innerText = data.current.feelslike_c;
    document.getElementById("humidity").innerText = data.current.humidity;
    document.getElementById("wind").innerText = `${data.current.wind_kph}`;
    document.getElementById("sunrise").innerText =data.forecast.forecastday[0].astro.sunrise;
    document.getElementById("sunset").innerText =data.forecast.forecastday[0].astro.sunset;

    const icon = document.getElementById("weatherIcon");
    const condition = data.current.condition.text.toLowerCase();

    if (condition.includes("rain")) icon.innerText = "🌧️";
    else if (condition.includes("cloud")) icon.innerText = "☁️";
    else if (condition.includes("snow")) icon.innerText = "❄️";
    else if (condition.includes("sun") || condition.includes("clear"))
      icon.innerText = "☀️";
    else icon.innerText = "🌈";

    const bg = document.getElementById("background");
    if (condition.includes("rain")) bg.className = "rainy";
    else if (condition.includes("cloud")) bg.className = "cloudy";
    else if (new Date().getHours() >= 18 || new Date().getHours() < 6) bg.className = "night";
    else bg.className = "sunny";

    const forecastEl = document.getElementById("forecast");
    forecastEl.innerHTML = "";
    data.forecast.forecastday.forEach((f) => {
      forecastEl.innerHTML += `
        <div class="forecast-item">
          <p><b>${new Date(f.date).toLocaleDateString("en-US", {
            weekday: "short",
          })}</b></p>
          <img src="https:${f.day.condition.icon}" width="40" alt="icon">
          <p>${f.day.condition.text}</p>
          <p>${f.day.maxtemp_c}° / ${f.day.mintemp_c}°</p>
        </div>`;
    });

    newQuote(condition);
  } catch (e) {
    console.error(e);
    alert(
      "Unable to fetch weather. Please check city name or try again later."
    );
  }
};

document.getElementById("getWeatherBtn").addEventListener("click", getWeather);
window.onload = getWeather;

function addCloud() {
  const cloud = document.createElement("div");
  cloud.classList.add("cloud");
  cloud.style.top = Math.random() * 50 + "vh";
  cloud.style.width = 100 + Math.random() * 200 + "px";
  cloud.style.height = 50 + Math.random() * 50 + "px";
  cloud.style.animationDuration = 30 + Math.random() * 30 + "s";
  document.getElementById("background").appendChild(cloud);
}
for (let i = 0; i < 6; i++) addCloud();
