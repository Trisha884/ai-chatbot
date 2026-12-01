

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");

  if (!city || !city.trim()) {
    return Response.json(
      { message: "Please enter a city name" },
      { status: 400 }
    );
  }

  const apiKey = process.env.WEATHER_API_KEY;

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { message: data.error?.message || "Weather not found" },
        { status: response.status }
      );
    }

    return Response.json({
      city: data.location.name,
      country: data.location.country,
      temperature: data.current.temp_c,
      feelsLike: data.current.feelslike_c,
      humidity: data.current.humidity,
      pressure: data.current.pressure_mb,
      minTemp: data.current.temp_c,
      maxTemp: data.current.temp_c,
      description: data.current.condition.text,
      icon: data.current.condition.icon,
      windSpeed: data.current.wind_kph,
      visibility: data.current.vis_km,
      clouds: data.current.cloud
    });

  } catch (error) {
    return Response.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
