# 🎬 CineScope – Movie Discovery & Watchlist

CineScope is a full-stack movie discovery application where users can explore movies, watch official trailers, write reviews, and manage personal watchlists.

## Features

- Discover trending, popular, top-rated and upcoming movies.
- Search movies by title and genre.
- View movie details and ratings.
- Watch official movie trailers.
- User registration and login.
- Add and remove movies from personal watchlists.
- Write, edit and delete reviews.
- Forgot password and reset password.
- User profile and password management.
- Responsive desktop and mobile design.

## Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

### API
- The Movie Database (TMDB) API

## Project Structure

CineScope/
├── client/
├── server/
├── .gitignore
└── README.md

## Installation

### 1. Clone repository

git clone https://github.com/Tanvikhuje24/CineScope.git

cd CineScope

### 2. Install frontend dependencies

cd client
npm install

### 3. Install backend dependencies

cd ../server
npm install

### 4. Configure environment variables

Create a .env file inside the server folder.

Configure the required MongoDB, TMDB, JWT and email variables according to your backend configuration.

Never share or upload your .env file.

### 5. Start backend

cd server
npm run dev

### 6. Start frontend

Open another terminal:

cd client
npm run dev

Open the local URL displayed by Vite.

## Developer

Tanvi Khuje

GitHub: https://github.com/Tanvikhuje24

## License

Developed for educational and portfolio purposes.

Movie data and images are provided by TMDB.
