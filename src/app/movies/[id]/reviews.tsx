import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../../../constants/colors";
import { icons } from "../../../../constants/icons";
import {
  fetchMovieReviews,
  getReviewAvatarUrl,
} from "../../../../services/api";
import { listMovieReviews } from "../../../../services/appwrite";
import useFetch from "../../../../services/useFetch";

export default function MovieReviews() {
  const { id } = useLocalSearchParams();
  const {
    data: reviews,
    loading,
    error,
  } = useFetch(() => fetchMovieReviews(id as string), true, [id]);
  const {
    data: userReviews,
    loading: userReviewsLoading,
    error: userReviewsError,
  } = useFetch(() => listMovieReviews(Number(id)), true, [id]);

  const hasReviews = Boolean(reviews?.length || userReviews?.length);

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="relative items-center justify-center mb-6 h-8">
        <Text className="text-white text-2xl font-bold">Reviews</Text>
        <TouchableOpacity
          className="absolute left-0"
          onPress={() => router.back()}
        >
          <Text className="text-accent font-semibold">Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {(loading || userReviewsLoading) && (
          <ActivityIndicator
            size="large"
            color={colors.accent}
            className="mt-10"
          />
        )}

        {error && <Text className="text-red-400">Failed to load TMDB reviews.</Text>}
        {userReviewsError && (
          <Text className="text-red-400">
            Failed to load user reviews.
          </Text>
        )}

        {!loading &&
          !userReviewsLoading &&
          !error &&
          !userReviewsError &&
          !hasReviews && (
          <Text className="text-light-200">No reviews available.</Text>
          )}

        {reviews?.map((review) => (
          <View key={review.id} className="bg-dark-100 rounded-xl p-4 mb-4">
            <View className="flex-row items-start">
              <Image
                source={
                  getReviewAvatarUrl(review.author_details?.avatar_path)
                    ? { uri: getReviewAvatarUrl(review.author_details?.avatar_path) ?? undefined }
                    : icons.person
                }
                className="size-10 rounded-full"
                tintColor={
                  getReviewAvatarUrl(review.author_details?.avatar_path)
                    ? undefined
                    : colors.accent
                }
              />
              <View className="flex-1 ml-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-white font-bold">
                    {review.author}
                  </Text>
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
            <Text className="text-light-200 mt-3">{review.content}</Text>
          </View>
        ))}

        {userReviews?.map((review) => (
          <View key={review.$id} className="bg-dark-100 rounded-xl p-4 mb-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-white font-bold">{review.userName}</Text>
              <Text className="text-accent text-lg">
                {"★".repeat(review.rating)}
              </Text>
            </View>
            <Text className="text-light-200 mt-3">{review.content}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
