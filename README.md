# Weather CLI Application

A command-line interface application that fetches and displays current weather for any city in the world using the Open-Meteo API.

## Project Overview

This project demonstrates modern Node.js development practices including:

- Asynchronous programming with async/await
- HTTP requests using axios
- Error handling and validation
- CLI argument parsing
- API integration

## Features

✅ **Command-line interface** - Simple, intuitive usage  
✅ **Real-time weather data** - Fetches current weather from Open-Meteo API  
✅ **City validation** - Validates city names and provides helpful error messages  
✅ **Error handling** - Gracefully handles network errors, invalid cities, and API failures  
✅ **User-friendly output** - Clean, readable weather information format

## Installation

1. Navigate to the project directory:

```bash
cd weather-cli
```

2. Install dependencies:

```bash
npm install
```

## Usage

Run the application with a city name as an argument:

```bash
node index.js "London"
```

### Example Output

```
Fetching weather for "London"...

Weather in London, United Kingdom: 15°C, Clear sky
```

### Additional Examples

```bash
node index.js "New York"
node index.js "Tokyo"
node index.js "Paris"
```

## API Used

The application uses the **Open-Meteo API**, which is:

- **Free** - No API key required
- **Open-source** - Publicly available weather data
- **Reliable** - Provides accurate weather forecasts
- **Fast** - Low latency responses

### API Endpoints

1. **Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search`
   - Converts city names to geographic coordinates

2. **Weather API**: `https://api.open-meteo.com/v1/forecast`
   - Fetches weather data using coordinates

## Architecture

### Key Functions

**`getWeather(city)`**

- Main async function that orchestrates the weather fetching process
- Validates input
- Calls geocoding API to find city coordinates
- Calls weather API to get current conditions
- Handles various error scenarios
- Returns structured weather data

**`getWeatherDescription(code)`**

- Converts WMO weather codes to human-readable descriptions
- Supports 20+ weather conditions

**`main()`**

- Entry point for the CLI application
- Parses command-line arguments
- Calls getWeather() and displays results
- Handles user errors gracefully

## Error Handling

The application gracefully handles:

- ❌ Missing city name argument
- ❌ Invalid city names
- ❌ Network connectivity issues
- ❌ API timeouts (5-second timeout)
- ❌ API errors and failures

## Development Process

This project was built using an AI-assisted workflow with GitHub Copilot:

### Step 1: Project Scaffolding

- Created project directory structure
- Generated package.json with axios dependency
- Set up npm scripts for easy execution

### Step 2: API Selection

- Evaluated free weather APIs
- Selected Open-Meteo for its reliability and no API key requirement
- Implemented two-step geocoding + weather fetch approach

### Step 3: Core Implementation

- Implemented async weather fetching with proper error handling
- Created WMO weather code converter
- Built CLI argument parsing and validation

### Step 4: Error Handling & UX

- Added comprehensive error messages
- Implemented timeout protection
- Validated all inputs
- Created helpful usage instructions

### Step 5: Testing & Refinement

- Tested with multiple cities
- Verified error handling
- Optimized output formatting

## Technologies Used

- **Runtime**: Node.js
- **HTTP Client**: axios (promise-based HTTP client)
- **Weather API**: Open-Meteo (free, no authentication required)
- **Package Manager**: npm

## Future Enhancements

- Add forecast (5-day or 7-day predictions)
- Support for multiple temperature units (Celsius, Fahrenheit, Kelvin)
- Caching to reduce API calls for the same city
- More detailed weather information (humidity, wind speed, pressure)
- Configuration file for user preferences
- Unit tests with Jest or Mocha
- Winston logging for better debugging

## Troubleshooting

### "City not found" error

- Verify the city name spelling
- Try using the full city name (e.g., "New York" instead of "NY")
- Note: The API uses English names for cities

### "Request timeout" error

- Check your internet connection
- Try again (the API might be temporarily slow)
- Verify no firewall is blocking requests to api.open-meteo.com

### Dependencies not installed

```bash
npm install
```

## License

ISC

## Author

Built with GitHub Copilot as a collaborative AI assistant.

## Submission
Weather CLI project for BEWD assignment.

## Feature Branch
Implemented Weather CLI using Open-Meteo API.
