import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import UserReviews from "./UserReviews";
import { colors } from "../constants/colors";
import { icons } from "../constants/icons";
import { getReviewAvatarUrl } from "../services/api";

interface MovieReviewsSectionProps {
  movie: MovieDetails | null;
  movieId: string | string[];
  reviews: MovieReviews[] | null;
  loading: boolean;
  error: Error | null;
}

export default function MovieReviewsSection({
  movie,
  movieId,
  reviews,
  loading,
  error,
}: MovieReviewsSectionProps) {
  return (
    <>
      <View className="mt-8 mb-4">
        <Text className="text-white text-xl font-bold">Reviews</Text>
        {!!reviews?.length && (
          <Pressable
            className="mt-2 self-start"
            onPress={() =>
              router.push({
                pathname: "/movies/[id]/reviews",
                params: { id: String(movieId) },
              })
            }
          >
            <Text className="text-accent font-semibold">View all</Text>
          </Pressable>
        )}
      </View>
      {loading && <Text className="text-light-200">Loading reviews...</Text>}
      {error && <Text className="text-red-400">Failed to load reviews</Text>}
      {!loading && !reviews?.length && (
        <Text className="text-light-200">No reviews available.</Text>
      )}
      {reviews?.slice(0, 2).map((review) => {
        const avatarUrl = getReviewAvatarUrl(review.author_details?.avatar_path);

        return (
          <View key={review.id} className="bg-dark-100 rounded-xl p-3 mb-3">
            <View className="flex-row items-start">
              <Image
                source={avatarUrl ? { uri: avatarUrl } : icons.person}
                className="size-9 rounded-full"
                tintColor={avatarUrl ? undefined : colors.accent}
              />
              <View className="flex-1 ml-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-white font-bold">{review.author}</Text>
                  {review.author_details?.rating && (
                    <View className="flex-row items-center gap-x-1 ml-2">
                      <Image source={icons.star} className="size-4" />
                      <Text className="text-xs text-white font-bold uppercase">
                        {Math.round(review.author_details.rating / 2)}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
            <Text className="text-light-200 mt-2" numberOfLines={3}>
              {review.content}
            </Text>
          </View>
        );
      })}
      {movie && <UserReviews movieId={movie.id} showComposer={false} />}
    </>
  );
}
