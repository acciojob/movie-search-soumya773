import React, { useState } from "react";
import './../styles/App.css';

const App = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const fetchMovies = () => {
  if (!query.trim()) {
    setError("Please enter a movie name.");
    setMovies([]);
    return;
  }

  fetch(`https://www.omdbapi.com/?apikey=99eb9fd1&s=${query}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setError("Invalid movie name. Please try again.");
        setMovies([]);
      }
    })
    .catch(() => {
      setError("Something went wrong. Try again.");
      setMovies([]);
    });
};

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies();
  };

  return (
    <div style={{ padding: "20px" }}>
      <form onSubmit={handleSearch}>
        <label>Search Movie </label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error" style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              width: "180px",
              textAlign: "center"
            }}
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}
              alt={movie.Title}
              style={{ width: "100%", height: "250px", objectFit: "cover" }}
            />
            <h4>{movie.Title}</h4>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App
