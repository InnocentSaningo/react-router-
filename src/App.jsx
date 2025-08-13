import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovieForm from "./components/AddMovieForm";
import MovieDescription from "./components/MovieDescription";

export default function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description:
        "A thief who enters the dreams of others to steal secrets must pull off his toughest job yet.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 5,
      trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      title: "Breaking Bad",
      description:
        "A high school chemistry teacher turned meth producer partners with a former student.",
      posterURL: "https://m.media-amazon.com/images/I/81kRz2vIbtL._AC_SL1500_.jpg",
      rating: 5,
      trailerLink: "https://www.youtube.com/embed/HhesaQXLuRY"
    }
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      m.rating >= filterRate
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>🎬 My Movie App</h1>
              <Filter
                filterTitle={filterTitle}
                setFilterTitle={setFilterTitle}
                filterRate={filterRate}
                setFilterRate={setFilterRate}
              />
              <AddMovieForm addMovie={addMovie} />
              <MovieList movies={filteredMovies} />
            </>
          }
        />
        <Route path="/movie/:title" element={<MovieDescription movies={movies} />} />
      </Routes>
    </div>
  );
}
