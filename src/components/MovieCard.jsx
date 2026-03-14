import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie">
      <div className="movie-year">{movie.Year}</div>

      <div
        className="movie-poster"
        style={{
          backgroundImage:
            movie.Poster !== "N/A" ? `url(${movie.Poster})` : "none",
        }}
      >
        {movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <div className="no-poster">
            <span className="no-poster-title">{movie.Title}</span>
            <span className="no-poster-sub">Poster Not Available</span>
          </div>
        )}
      </div>

      <div className="movie-info">
        <span className="movie-type">{movie.Type}</span>
        <h3 className="movie-title">{movie.Title}</h3>
      </div>
    </div>
  );
};

export default MovieCard;
