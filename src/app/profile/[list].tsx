import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MovieCard from "../../../components/MovieCard";
import { colors } from "../../../constants/colors";
import { listUserReviews } from "../../../services/appwrite";
import { useAuth } from "../../context/AuthContext";
import { useMovieContext } from "../../context/MovieContext";
import useFetch from "../../../services/useFetch";

const listTitles = {
  likes: "Likes",
  films: "Films",
  reviews: "Reviews",
} as const;

export default function ProfileList() {
  const { list } = useLocalSearchParams();
  const selectedList = String(list ?? "likes") as keyof typeof listTitles;
  const title = listTitles[selectedList] ?? listTitles.likes;
  const { user } = useAuth();
  const { likedMovies, watchedMovies } = useMovieContext();
  const pageTitle = user?.name ? `${user.name}'s ${title}` : title;
  const { data: reviews, loading, error } = useFetch(
    () => listUserReviews(user?.$id ?? ""),
    selectedList === "reviews" && Boolean(user),
    [user?.$id, selectedList],
  );

  const movies =
    selectedList === "films" ? watchedMovies : likedMovies;

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="relative items-center justify-center mb-6 h-8">
        <Text className="text-white text-xl font-bold" numberOfLines={1}>
          {pageTitle}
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

      {selectedList === "reviews" ? (
        <>
          {loading && (
            <ActivityIndicator
              size="large"
              color={colors.accent}
              className="mt-10"
            />
          )}
          {error && (
            <Text className="text-red-400">
              Failed to load your reviews.
            </Text>
          )}
          {!loading && !error && !reviews?.length && (
            <Text className="text-light-200">No reviews yet.</Text>
          )}
          {reviews?.map((review) => (
            <View key={review.$id} className="bg-dark-100 rounded-xl p-4 mb-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-white font-bold">
                  Movie #{review.movie_id}
                </Text>
                <Text className="text-accent">
                  {"★".repeat(review.rating)}
                </Text>
              </View>
              <Text className="text-light-200 mt-3">{review.content}</Text>
            </View>
          ))}
        </>
      ) : (
        <FlatList
          data={movies}
          numColumns={3}
          renderItem={({ item }) => (
            <MovieCard
              {...item}
              className="w-[30%]"
              imageClassName="w-full h-52 rounded-lg"
            />
          )}
          keyExtractor={(item) => String(item.id)}
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            marginBottom: 10,
          }}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <Text className="text-light-200 mt-8">
              No movies in this list yet.
            </Text>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
