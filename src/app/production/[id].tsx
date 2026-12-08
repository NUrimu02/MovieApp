import { useLocalSearchParams } from "expo-router";
import MovieCollectionScreen from "../../../components/MovieCollectionScreen";
import { fetchMoviesByCompany } from "../../../services/api";

export default function ProductionMovies() {
  const { id, name } = useLocalSearchParams();
  const companyId = String(id ?? "");
  const companyName = String(name ?? "Production");

  return (
    <MovieCollectionScreen
      title={companyName}
      requestKey={companyId}
      loadMovies={() => fetchMoviesByCompany(companyId)}
    />
  );
}
