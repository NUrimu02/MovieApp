import { ActivityIndicator, Pressable, Text, View } from "react-native";
import MovieCard from "./MovieCard";
import type { MovieItem } from "../src/context/MovieContext";
import { colors } from "../constants/colors";

interface ProfileFavoriteMoviesProps {
  movies: MovieItem[];
  loading: boolean;
  onChooseMovie: () => void;
}

export default function ProfileFavoriteMovies({
  movies,
  loading,
  onChooseMovie,
}: ProfileFavoriteMoviesProps) {
  const slots = Array.from(
    { length: 3 },
    (_, index) => movies[index] ?? null,
  );

  return loading ? (
    <ActivityIndicator size="small" color={colors.accent} className="mt-10" />
  ) : (
    <View className="mt-10">
      <Text className="text-lg text-white font-bold mt-5 mb-3">
        Favorite Movies
      </Text>
      <View className="flex-row gap-5 mt-3 mb-4">
        {slots.map((movie, index) =>
          movie ? (
            <MovieCard
              key={movie.id}
              {...movie}
              className="w-[30%]"
              imageClassName="w-full h-52 rounded-lg"
            />
          ) : (
            <Pressable
              key={`empty-favorite-${index}`}
              className="w-[30%] h-52 rounded-lg bg-dark-100"
              onPress={onChooseMovie}
              accessibilityRole="button"
              accessibilityLabel="Choose a favorite movie"
              accessibilityHint="Opens search to choose a movie"
            />
          ),
        )}
      </View>
    </View>
  );
}
