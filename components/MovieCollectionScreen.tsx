import { router } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MovieCard from "./MovieCard";
import { colors } from "../constants/colors";
import useFetch from "../services/useFetch";

interface MovieCollectionScreenProps {
  title: string;
  requestKey: string;
  loadMovies: () => Promise<Movie[]>;
}

export default function MovieCollectionScreen({
  title,
  requestKey,
  loadMovies,
}: MovieCollectionScreenProps) {
  const { data: movies, loading, error } = useFetch(
    loadMovies,
    true,
    [requestKey],
  );

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="relative items-center justify-center mb-6 h-8">
        <Text className="text-white text-xl font-bold" numberOfLines={1}>
          {title}
        </Text>
        <TouchableOpacity
          className="absolute left-0"
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text className="text-accent font-semibold">Back</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.accent}
          className="mt-10"
        />
      )}
      {error && (
        <Text className="text-red-400">Failed to load movies.</Text>
      )}
      {!loading && !error && !movies?.length && (
        <Text className="text-light-200">No movies found.</Text>
      )}
      {!loading && !error && (
        <FlatList
          data={movies ?? []}
          renderItem={({ item }) => <MovieCard {...item} />}
          keyExtractor={(item) => String(item.id)}
          numColumns={3}
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            marginBottom: 10,
          }}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
