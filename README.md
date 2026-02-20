# Weather App 🌦️

A modern, responsive weather application built with **React** and **Vite**. This app provides real-time weather updates, detailed forecasts, and location-based weather data using the OpenWeatherMap and Geoapify APIs.

## ✨ Features

- **Real-time Weather Data**: Current temperature, humidity, wind speed, pressure, visibility, and more.
- **5-Day Forecast**: Scrollable list of weather forecasts for upcoming days.
- **Location Search**: Auto-complete search bar to find weather for any city globally.
- **Geolocation Support**: Automatically detects your current location (permission required).
- **Sunrise & Sunset**: Accurate timings for sunrise and sunset.
- **Dark/Light Mode**: Toggle between themes for better visibility.
- **Responsive Design**: Optimized for Desktop, Tablet, and Mobile devices.

## 🛠️ Tech Stack

- **Frontend**: [React](https://reactjs.org/), [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Ant Design](https://ant.design/)
- **State Management**: React Context API
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Utilities**: [Moment.js](https://momentjs.com/) (Time formatting), [Lodash](https://lodash.com/) (Debouncing)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/TARUNVSMK/weather_app.git
   cd weather_app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add your API keys. You can use `.env-sample` as a reference.

   ```env
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key
   VITE_GEOCODING_API_KEY=your_geoapify_api_key
   ```

   - **OpenWeatherMap API Key**: Sign up at [OpenWeatherMap](https://openweathermap.org/api) to get your key.
   - **Geoapify API Key**: Sign up at [Geoapify](https://www.geoapify.com/) to get your key.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in Browser:**
   Go to `http://localhost:5173` (or the port shown in your terminal).

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the build locally:

```bash
npm run preview
```

## 🌐 Deployment

### Deploy to Netlify (Recommended)

1.  Push your code to a GitHub repository.
2.  Log in to [Netlify](https://www.netlify.com/).
3.  Click **"Add new site"** > **"Import an existing project"**.
4.  Connect to GitHub and select your repository.
5.  Netlify will auto-detect the settings from `netlify.toml`:
    - **Build command:** `npm run build`
    - **Publish directory:** `dist`
6.  **Important:** Click **"Show advanced"** -> **"New variable"** and add your environment variables:
    - `VITE_OPENWEATHER_API_KEY`
    - `VITE_GEOCODING_API_KEY`
7.  Click **"Deploy site"**.

### Manual Deployment

1.  Run `npm run build` locally.
2.  Drag and drop the `dist` folder to the [Netlify Drop](https://app.netlify.com/drop) page.

## 📂 Project Structure

```
src/
├── api/            # API call functions (OpenWeather, Geoapify)
├── assets/         # Images and static assets
├── components/     # Reusable components (Card, Header, SearchBar, etc.)
├── context/        # App context for global state (theme, unit, location)
├── hooks/          # Custom hooks (e.g., useWindowSize)
├── utils/          # Helper functions
├── App.jsx         # Main application component
└── main.jsx        # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and create a pull request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).