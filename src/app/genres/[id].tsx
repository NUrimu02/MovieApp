import { useLocalSearchParams } from "expo-router";
import MovieCollectionScreen from "../../../components/MovieCollectionScreen";
import { fetchMoviesByGenre } from "../../../services/api";

export default function GenreMovies() {
  const { id, name } = useLocalSearchParams();
  const genreId = String(id ?? "");
  const genreName = String(name ?? "Genre");

  return (
    <MovieCollectionScreen
      title={genreName}
      requestKey={genreId}
      loadMovies={() => fetchMoviesByGenre(genreId)}
    />
  );
}
