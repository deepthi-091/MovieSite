export default function GenreFilter({ genres, selected, onChange }) {
  function toggleGenre(genre) {
    if (selected.includes(genre)) {
      onChange(selected.filter(g => g !== genre));
    } else {
      onChange([...selected, genre]);
    }
  }

  return (
    <div style={{ marginBottom: "15px" }}>
      <label>Select Genres:</label>
      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "10px" }}>
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => toggleGenre(g)}
            style={{
              margin: "5px",
              padding: "5px 10px",
              borderRadius: "8px",
              border: "1px solid gray",
              background: selected.includes(g) ? "lightblue" : "white",
              cursor: "pointer"
            }}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}