import { Routes, Route } from "react-router-dom";
import MoviesPage from "./Pages/MoviePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MoviesPage />} />
    </Routes>
  );
}