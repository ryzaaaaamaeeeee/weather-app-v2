# weather-app-v2

An upgraded weather app built with vanilla HTML, CSS, and JavaScript. Get real-time weather data for any city — or just use your current location!

---

## 🚀 Live Demo

> **[Check the weather here!](https://ryzaaaaamaeeeee.github.io/weather-app-v2/)**

---

## 📸 Features

- 🔍 **Search by city** — get real-time weather instantly
- 📍 **Use my location** — geolocation support via browser API
- 🌡️ **°C / °F toggle** — switch temperature units on the fly
- 🕐 **Search history** — last 5 searched cities saved to `localStorage`
- ⏳ **Loading spinner** — displays while fetching data
- 🌤️ **Weather icons** — emoji icons based on weather condition ID
- 💧 **Humidity display** — shows current humidity percentage
- ⚠️ **Error handling** — friendly messages for invalid cities or denied location

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling & spinner animation |
| Vanilla JavaScript | App logic & interactivity |
| Fetch API | Async data fetching |
| OpenWeatherMap API | Real-time weather data |
| Geolocation API | Browser location detection |
| localStorage API | Search history persistence |

---

## 📁 Project Structure

```
weather-app-v2/
├── index.html   # App structure and layout
├── style.css    # Styling and animations
└── script.js    # Weather logic and API calls
```

---

## ⚙️ How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/ryzaaaaamaeeeee/weather-app-v2.git
   ```

2. **Navigate into the project folder**
   ```bash
   cd weather-app-v2
   ```

3. **Add your API key**
   - Get a free API key from [openweathermap.org](https://openweathermap.org/api)
   - Replace `YOUR_API_KEY_HERE` in `script.js` with your actual key

4. **Open `index.html` in your browser**
   ```bash
   open index.html
   # or just double-click the file in your file explorer
   ```

---

## 🌐 Deploy on GitHub Pages (Free Hosting)

1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select `main` branch → `/ (root)`
4. Click **Save**
5. Your app will be live at:
   ```
   https://ryzaaaaamaeeeee.github.io/weather-app-v2/
   ```

---

## 🔄 Changelog (v2 upgrades)

| Feature | Status |
|---|---|
| Geolocation support | ✅ New |
| °C / °F toggle | ✅ New |
| Search history | ✅ New |
| Loading spinner | ✅ New |

---

## 🌱 Future Improvements

- [ ] 5-day forecast
- [ ] Hourly forecast chart using Chart.js
- [ ] Dynamic background based on weather condition
- [ ] Auto-suggest city names as you type

---

## 👤 Author

Made with 💛 by **Ryza Mae**
GitHub: [@ryzaaaaamaeeeee](https://github.com/ryzaaaaamaeeeee)

> *Built with the help of AI as a learning project.*

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
