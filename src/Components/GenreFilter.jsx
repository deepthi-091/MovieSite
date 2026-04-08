import styles from "./GenreFilter.module.css";

export default function GenreFilter({ genres, selected, onChange }) {
  function toggleGenre(genre) {
    if (selected.includes(genre)) {
      onChange(selected.filter((g) => g !== genre));
    } else {
      onChange([...selected, genre]);
    }
  }

  return (
    <div className={styles.container}>
      <label className={styles.label}>Select Genres:</label>

      <div className={styles.buttonsWrapper}>
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => toggleGenre(g)}
            className={`${styles.genreButton} ${
              selected.includes(g) ? styles.active : ""
            }`}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}