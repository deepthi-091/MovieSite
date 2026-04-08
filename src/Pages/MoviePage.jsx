import { useEffect, useState } from "react";
import MovieTable from "../Components/MovieTable";
import TitleFilter from "../Components/TitleFilter";
import GenreFilter from "../Components/GenreFilter";
import styles from "./MoviePage.module.css";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          "https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json"
        );
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      }
    };

    fetchMovies();
  }, []);

  const allGenres = [...new Set(movies.flatMap((m) => m.genres))];

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());

    const matchesGenre =
      selectedGenres.length === 0 ||
      movie.genres.some((g) => selectedGenres.includes(g));

    return matchesTitle && matchesGenre;
  });

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Movie List</h1>

      <div className={styles.filters}>
        <TitleFilter value={titleFilter} onChange={setTitleFilter} />
        <GenreFilter
          genres={allGenres}
          selected={selectedGenres}
          onChange={setSelectedGenres}
        />
      </div>

      <MovieTable movies={filteredMovies} />
    </div>
  );
}