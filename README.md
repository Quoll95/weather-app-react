# Weather App — React

A React weather app: search any city or use geolocation to get current
conditions, with a dynamic background that changes with the weather (sun, rain,
snow, clouds, thunder) and a "today" widget. Powered by the OpenWeatherMap API.

## Features

- **City search** — type a city, get current weather
- **Geolocation** — one-tap weather for your current position
- **Dynamic backgrounds** — image changes per condition
- **Today widget** — compact current-conditions card
- Loading states and responsive layout

## Tech Stack

- React (Create React App)
- OpenWeatherMap API

## Getting Started

```bash
npm install
npm start        # http://localhost:3000
```

## Configuration (⚠️ before publishing)

The OpenWeatherMap API key is currently **hardcoded** in `src/Pages/Home.js`.
Before pushing public, move it to an environment variable and rotate the key:

```env
# .env (git-ignored)
REACT_APP_OWM_API_KEY=your_openweathermap_key
```

Then read it via `process.env.REACT_APP_OWM_API_KEY`.

## License

Personal/portfolio project. All rights reserved.
