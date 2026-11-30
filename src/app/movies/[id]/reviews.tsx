import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { icons } from "../../../../constants/icons";
import { fetchMovieReviews } from "../../../../services/api";
import useFetch from "../../../../services/useFetch";

export default function MovieReviews() {
  const { id } = useLocalSearchParams();
  const {
    data: reviews,
    loading,
    error,
  } = useFetch(() => fetchMovieReviews(id as string));

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-white text-2xl font-bold">Reviews</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-accent font-semibold">Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {loading && (
          <ActivityIndicator size="large" color="#AB8BFF" className="mt-10" />
        )}

        {error && <Text className="text-red-400">Failed to load reviews.</Text>}

        {!loading && !error && !reviews?.length && (
          <Text className="text-light-200">No reviews available.</Text>
        )}

        {reviews?.map((review) => (
          <View key={review.id} className="bg-dark-100 rounded-xl p-4 mb-4">
            <Text className="text-white font-bold">{review.author}</Text>
            {review.author_details?.rating && (
              <View className="flex-row items-center justify-start gap-x-1 mt-1">
                <Image source={icons.star} className="size-4" />
                <Text className="text-xs text-white font-bold uppercase">
                  {Math.round(review.author_details.rating / 2)}
                </Text>
              </View>
            )}
            <Text className="text-light-200 mt-3">{review.content}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
