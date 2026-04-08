import { useEffect, useState } from "react";
import MovieTable from "../Components/MovieTable";
import TitleFilter from "../Components/TitleFilter";
import GenreFilter from "../Components/GenreFilter";
import styles from "./MoviesPage.module.css";
export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  const allGenres = [...new Set(movies.flatMap(m => m.genres))];
n
  const filteredMovies = movies.filter(movie => {
    const matchesTitle =
      movie.title.toLowerCase().includes(titleFilter.toLowerCase());

    const matchesGenre =
      selectedGenres.length === 0 ||
      movie.genres.some(g => selectedGenres.includes(g));

    return matchesTitle && matchesGenre;
  });

  return (
    

<div className={styles.container}>
  <h1 className={styles.heading}>Movie List</h1>
  <div className={styles.filters}>
    <TitleFilter />
    <GenreFilter />
  </div>
  <MovieTable />
</div>
  );
}