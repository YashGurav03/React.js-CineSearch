# 🎬 CineSearch — Movie Search App

A clean, modern movie search app built with **React** and the **OMDB API**.
Designed as a portfolio project to demonstrate real-world React skills.

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/cinesearch.git
cd cinesearch
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free OMDB API key
- Visit [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
- Sign up for a free key
- Open `src/hooks/useMovies.js` and replace `'trilogy'` with your key:
```js
const API_KEY = 'your_key_here';
```

### 4. Start the app
```bash
npm start
```

---

## ✨ Features

- 🔍 **Search** any movie, TV series, or game by title
- 🎴 **Movie cards** with posters, year, type, and rating badges
- 📄 **Detail modal** — plot, cast, director, runtime, genre, and star ratings
- 🗂️ **Filter** results by Movies / Series / Games
- 💅 **Dark UI** with smooth hover animations and modal transitions
- 📱 **Responsive** — works on mobile and desktop

---

## 🧱 Project Structure

```
src/
├── components/
│   ├── SearchBar.js        # Search input + button
│   ├── SearchBar.module.css
│   ├── FilterBar.js        # Type filter buttons
│   ├── FilterBar.module.css
│   ├── MovieCard.js        # Individual movie card
│   ├── MovieCard.module.css
│   ├── MovieModal.js       # Detail popup modal
│   └── MovieModal.module.css
├── hooks/
│   └── useMovies.js        # Custom hook for OMDB API calls
├── utils/
│   └── helpers.js          # Default movies, star rating, filter config
├── styles/
│   └── global.css          # Global CSS variables and resets
├── App.js                  # Root component — wires everything together
└── App.module.css
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| CSS Modules | Scoped, component-level styles |
| OMDB API | Movie data source |
| Custom Hook (`useMovies`) | Data fetching + state |

---

## 💡 React Concepts Demonstrated

- `useState` — manages search results, filter, selected movie
- `useEffect` — fetches movie details when modal opens
- `useMemo` — filters movies without re-fetching
- `useCallback` — stable reference for search function
- **Custom Hook** — `useMovies` encapsulates API logic
- **CSS Modules** — scoped styles per component
- **Props & Events** — parent-child communication

---

## 📸 Screenshot

> Search → Browse → Click → See full details

---

## 📄 License

MIT — free to use for personal and commercial projects.
