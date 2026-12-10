# Weatherly

Weatherly is a simple, clean, and responsive weather web application built with HTML, CSS, and JavaScript. It fetches live weather data from the [OpenWeatherMap API](https://openweathermap.org/api).

## Features

- Enter a city and country to look up live weather
- Provide your OpenWeatherMap API key through the interface (nothing is hard-coded)
- Displays:
  - Location name
  - Current temperature
  - Weather condition
  - Feels-like temperature
  - Humidity
  - Wind speed
  - Pressure
- Error handling for invalid API keys, unknown locations, and failed requests
- Minimalist, mobile-responsive design

## Project Structure

```
Weather_App/
├── index.html   # Application markup
├── style.css    # Styles (responsive, minimalist)
├── script.js    # OpenWeatherMap API integration and UI logic
└── README.md    # This file
```

## How to Run

1. Clone or download this folder.
2. Open `index.html` in any modern web browser.
3. Enter your OpenWeatherMap API key, a city, and a country code (e.g. `GB`), then click **Get Weather**.

No build step or local server is required — the app runs as a static file.

## Getting an API Key

1. Sign up at [OpenWeatherMap](https://home.openweathermap.org/users/sign_up).
2. Obtain a free API key from your account dashboard.
3. Paste the key into the API key field in the app.

## Error Handling

The app shows helpful messages when:

- The API key is invalid
- The city/country cannot be found
- The network request fails

## License

MIT
