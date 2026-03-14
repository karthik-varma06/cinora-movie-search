import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import "./styles/App.css";
import SearchIcon from "./assets/search.svg";

const API_URL = `https://www.omdbapi.com?apikey=${process.env.REACT_APP_OMDB_KEY}`;

const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();
    setMovies(data.Search || []);
  };

  useEffect(() => {
    searchMovies("Spiderman");
  }, []);

  useEffect(() => {
  const moveLight = (e) => {
    const glow = document.body.style;
    glow.setProperty("--x", `${e.clientX}px`);
    glow.setProperty("--y", `${e.clientY}px`);
  };

  window.addEventListener("mousemove", moveLight);
  return () => window.removeEventListener("mousemove", moveLight);
}, []);


  return (
    <div className="app">
      {/* CINORA HERO */}
      <div className="hero">
        <h1 className="brand-title">CINORA</h1>
        <p className="brand-tagline">Where Cinema Has a Soul.</p>
      </div>

      {/* SEARCH */}
      <div className="search">
        <input
          placeholder="Search for a film..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies(searchTerm)}
        />
        <img
          src={SearchIcon}
          alt="search"
          onClick={() => searchMovies(searchTerm)}
        />
      </div>

      {/* MOVIES */}
      {movies?.length > 0 ? (
        <div className="container">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No movies found</h2>
        </div>
      )}
    </div>
  );
};

export default App;
