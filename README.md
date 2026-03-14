# CINORA — Movie Search Application

## Project Description

CINORA is a React-based movie search application that allows users to discover films instantly using the OMDb (Open Movie Database) API.
The application provides a visually polished interface where users can search for movies by title and view relevant details such as the poster, release year, and type.

The goal of this project is to demonstrate the use of React fundamentals such as functional components, hooks, conditional rendering, and API integration while maintaining a clean UI design.

---

## Demo

Run the project locally after starting the development server:

http://localhost:3000

---

## Features

* Movie search functionality using the OMDb API
* Dynamic results rendering based on search input
* Default movie results displayed on initial load
* Responsive and animated user interface
* Graceful handling of missing movie posters
* Component-based React architecture

---

## Tech Stack

Frontend

* React
* JavaScript (ES6+)
* CSS3

API

* OMDb API (Open Movie Database)

Tooling

* Node.js
* npm
* Create React App

---

## Project Structure

```
cinora-movie-search
│
├── public
│   ├── favicon.ico
│   └── index.html
│
├── src
│   ├── components
│   │   └── MovieCard.jsx
│   │
│   ├── assets
│   │   └── search.svg
│   │
│   ├── styles
│   │   └── App.css
│   │
│   ├── App.js
│   └── index.js
│
├── .gitignore
├── package.json
└── README.md
```

---

## Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/karthik-varma06/cinora-movie-search.git
```

### 2. Navigate to the project folder

```
cd cinora-movie-search
```

### 3. Install dependencies

```
npm install
```

### 4. Create an environment file

Create a file named `.env` in the root directory of the project.

Add the following variable:

```
REACT_APP_OMDB_KEY=your_api_key_here
```

### 5. Start the development server

```
npm start
```

The application will run at:

```
http://localhost:3000
```

## API Credits

This project uses the Open Movie Database API.

OMDb API: https://www.omdbapi.com/

To obtain an API key:

1. Visit the OMDb API website.
2. Request a free API key.
3. Add the key to your `.env` file as described above.

---


