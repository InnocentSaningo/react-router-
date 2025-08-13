import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "200px",
        textAlign: "center"
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{movie.title}</h3>
      <p>{movie.description.substring(0, 50)}...</p>
      <strong>⭐ {movie.rating}</strong>
      <br />
      <Link to={`/movie/${encodeURIComponent(movie.title)}`}>View Details</Link>
    </div>
  );
}
