# 🎬 Movie Search App

This is a beginner React project I built to practice working with APIs, useEffect, component composition, and responsive design using Tailwind CSS.

The app allows users to search for movies and see the results displayed in a clean, responsive grid layout.

## Demo
https://movie-gridlist.netlify.app/

## 🚀 What This App Does

- Lets users search for movies by title
- Fetches movie data from the OMDb API
- Displays the number of results found
- Shows movies in a responsive grid
- Handles loading state while fetching data
- Displays a fallback image if a poster is unavailable

## 🧠 What I Practiced in This Project

While building this app, I worked on:
- Using useState to manage data
- Using useEffect to fetch data from an API
- Passing props between components
- Component composition
- Conditional rendering
- Handling API responses and errors
- Building responsive layouts with Tailwind CSS

This project helped me better understand how React re-renders when state changes and how useEffect works with dependency arrays.

## 🛠 Tech Stack

- React (with Vite)
- Tailwind CSS
- OMDb API

## 📂 Project Structure
src/
 ├── App.jsx
 ├── components/
   ├── SearchBar.jsx
   ├── MovieGrid.jsx
   ├── MovieCard.jsx

## 🔑 How to Run This Project
1️⃣ Clone the repository
git clone https://github.com/yourusername/movie-search-app.git
cd movie-search-app

2️⃣ Install dependencies
npm install

3️⃣ Get an API key

Go to http://www.omdbapi.com/apikey.aspx

Request a free API key

Replace the API key inside App.jsx

const API_KEY = "YOUR_API_KEY";

4️⃣ Start the development server
npm run dev



## 📌 Why I Built This
I built this project to strengthen my understanding of:

- Real API integration
- React state management
- Clean component structure
-  Responsive UI design

