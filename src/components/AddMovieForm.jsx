import { useState } from "react";

export default function AddMovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);
  const [trailerLink, setTrailerLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !posterURL || !trailerLink) {
      return alert("Please fill in all fields");
    }
    addMovie({
      title,
      description,
      posterURL,
      rating: Number(rating),
      trailerLink
    });
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating(0);
    setTrailerLink("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        style={{ marginRight: "10px", padding: "5px", width: "80px" }}
      />
      <input
        type="text"
        placeholder="Trailer Link (YouTube embed URL)"
        value={trailerLink}
        onChange={(e) => setTrailerLink(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <button type="submit">Add Movie</button>
    </form>
  );
}
