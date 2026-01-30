const axios = require('axios');

/**
 * Fetches weather data for a given city using the Open-Meteo API
 * @param {string} city - The city name
 * @returns {Promise<object>} - Weather data including temperature and description
 */
async function getWeather(city) {
  try {
    // Validate input
    if (!city || city.trim() === '') {
      throw new Error('City name cannot be empty');
    }

    // First, geocode the city name to get coordinates using Open-Meteo Geocoding API
    const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      },
      timeout: 10000
    });

    // Check if any results were found
    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }

    const location = geoResponse.data.results[0];
    const { latitude, longitude, name, country } = location;

    // Now fetch weather data using the coordinates
    const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: latitude,
        longitude: longitude,
        current: 'temperature_2m,weather_code',
        timezone: 'auto'
      },
      timeout: 10000
    });

    const weatherData = weatherResponse.data.current;
    const temperature = weatherData.temperature_2m;
    const weatherCode = weatherData.weather_code;

    // Convert WMO weather code to description
    const weatherDescription = getWeatherDescription(weatherCode);

    return {
      city: name,
      country: country,
      temperature: temperature,
      description: weatherDescription
    };
  } catch (error) {
    if (error.response) {
      // API responded with error status
      throw new Error(`API error: ${error.response.status} - Unable to fetch weather data`);
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout: Unable to reach weather service');
    } else if (error.code === 'ENOTFOUND') {
      throw new Error('Network error: Unable to connect to weather service');
    } else {
      throw error;
    }
  }
}

/**
 * Converts WMO weather code to a human-readable description
 * @param {number} code - WMO weather code
 * @returns {string} - Weather description
 */
function getWeatherDescription(code) {
  const weatherCodes = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };

  return weatherCodes[code] || 'Unknown conditions';
}

/**
 * Main entry point for the CLI application
 */
async function main() {
  // Get city name from command-line arguments
  const city = process.argv[2];

  // Validate that a city name was provided
  if (!city) {
    console.error('Usage: node index.js "<city_name>"');
    console.error('Example: node index.js "London"');
    process.exit(1);
  }

  try {
    console.log(`Fetching weather for "${city}"...`);
    const weather = await getWeather(city);
    
    // Display weather information in the required format
    console.log(`\nWeather in ${weather.city}, ${weather.country}: ${weather.temperature}°C, ${weather.description}\n`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Run the application
main();
