export const fetchWeather = async (city) => {
  try {
    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_KEY; // put key in .env.local
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) throw new Error("Weather data not found");
    return await response.json();
  } catch (error) {
    console.error("Weather fetch error:", error);
    return null;
  }
};
