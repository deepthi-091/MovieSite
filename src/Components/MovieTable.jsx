import styles from "./MovieTable.module.css";
export default function MovieTable({ movies }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Thumbnail</th>
          <th>Title</th>
          <th>Year</th>
          <th>Cast</th>
          <th>Genres</th>
        </tr>
      </thead>

      <tbody>
        {movies.map((movie, i) => (
          <tr key={i}>
            <td>
              <img
                src={movie.thumbnail}
                alt={movie.title}
                width="60"
                height="80"
                style={{ objectFit: "cover", background: "#eee" }}
              />
            </td>
            <td>{movie.title}</td>
            <td>{movie.year}</td>
            <td>{movie.cast.join(", ")}</td>
            <td>{movie.genres.join(", ")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}