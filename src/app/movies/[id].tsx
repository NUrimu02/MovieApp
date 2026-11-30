import { useMovieContext, type MovieItem } from "@/context/MovieContext";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { icons } from "../../../constants/icons";
import { fetchMovieDetails, fetchMovieReviews } from "../../../services/api";
import useFetch from "../../../services/useFetch";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-sm mt-2">
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const {
    isInWatchlist,
    isLiked,
    isWatched,
    toggleWatchlist,
    toggleLiked,
    toggleWatched,
  } = useMovieContext();
  const [actionsOpen, setActionsOpen] = useState(false);

  const { data: movie, loading } = useFetch(() =>
    fetchMovieDetails(id as string),
  );
  const {
    data: reviews,
    loading: reviewsLoading,
    error: reviewsError,
  } = useFetch(() => fetchMovieReviews(id as string));

  const handleMovieAction = (action: "watchlist" | "liked" | "watched") => {
    if (!movie) return;

    const movieItem: MovieItem = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
    };

    if (action === "watchlist") toggleWatchlist(movieItem);
    if (action === "liked") toggleLiked(movieItem);
    if (action === "watched") toggleWatched(movieItem);

    setActionsOpen(false);
  };

  return (
    <View className="bg-primary flex-1">
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 80,
        }}
      >
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
            }}
            className="w-full h-[550px]"
            resizeMode="stretch"
          />
        </View>

        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">{movie?.title}</Text>
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movie?.release_date?.split("-")}
            </Text>
            <Text className="text-light-200 text-sm">{movie?.runtime}</Text>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />
            <Text className="text-white font-bold text-sm">
              {Math.round(movie?.vote_average ?? 0)}/10
            </Text>
            <Text className="text-light-200 text-sm">
              ({movie?.vote_count})
            </Text>
          </View>

          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(" - ") || "N/A"}
          />
          <View className="flex flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={`$${(movie?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round(movie?.revenue ?? 0) / 1_000_000}`}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies.map((c) => c.name).join(" - ") ||
              "N/A"
            }
          />

          <View className="flex-row items-center justify-between mt-8 mb-4">
            <Text className="text-white text-xl font-bold">Reviews</Text>
            {!!reviews?.length && (
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/movies/[id]/reviews",
                    params: { id: String(id) },
                  })
                }
              >
                <Text className="text-accent font-semibold">View all</Text>
              </Pressable>
            )}
          </View>
          {reviewsLoading && (
            <Text className="text-light-200">Loading reviews...</Text>
          )}
          {reviewsError && (
            <Text className="text-red-400">Failed to load reviews</Text>
          )}
          {!reviewsLoading && !reviews?.length && (
            <Text className="text-light-200">No reviews available.</Text>
          )}
          {reviews?.slice(0, 2).map((review) => (
            <View key={review.id} className="bg-dark-100 rounded-xl p-3 mb-3">
              <Text className="text-white font-bold">{review.author}</Text>
              {review.author_details?.rating && (
                <View className="flex-row items-center justify-start gap-x-1 mt-1">
                  <Image source={icons.star} className="size-4" />
                  <Text className="text-xs text-white font-bold uppercase">
                    {Math.round(review.author_details.rating / 2)}
                  </Text>
                </View>
              )}
              <Text className="text-light-200 mt-2" numberOfLines={3}>
                {review.content}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity
        className="absolute bottom-24 right-5 bg-accent rounded-lg p-3 z-50"
        onPress={() => setActionsOpen(true)}
        disabled={!movie}
        accessibilityRole="button"
        accessibilityLabel="Open movie actions"
      >
        <Text className="text-white text-2xl font-bold">...</Text>
      </TouchableOpacity>

      <Modal
        visible={actionsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setActionsOpen(false)}
      >
        <View className="flex-1 justify-end">
          <Pressable
            className="absolute inset-0 bg-black/60"
            onPress={() => setActionsOpen(false)}
          />
          <View className="bg-dark-100 rounded-t-3xl px-5 pt-5 pb-10">
            <View className="self-center w-12 h-1 rounded-full bg-light-300 mb-5" />
            <Text className="text-white text-xl font-bold mb-4">
              {movie?.title}
            </Text>

            <View className="flex-row justify-center items-center gap-6">
              <TouchableOpacity
                className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
                onPress={() => handleMovieAction("watchlist")}
                accessibilityRole="button"
                accessibilityLabel={
                  movie && isInWatchlist(movie.id)
                    ? "Remove from watchlist"
                    : "Add to watchlist"
                }
              >
                <Image
                  source={
                    movie && isInWatchlist(movie.id) ? icons.saved : icons.save
                  }
                  className="size-9"
                  tintColor="#fff"
                />
                <Text className="text-white text-xs font-semibold mt-2">
                  Watchlist
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
                onPress={() => handleMovieAction("liked")}
                accessibilityRole="button"
                accessibilityLabel={
                  movie && isLiked(movie.id) ? "Unlike movie" : "Like movie"
                }
              >
                <Image
                  source={movie && isLiked(movie.id) ? icons.liked : icons.like}
                  className="size-9"
                  tintColor="#fff"
                />
                <Text className="text-white text-xs font-semibold mt-2">
                  Like
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
                onPress={() => handleMovieAction("watched")}
                accessibilityRole="button"
                accessibilityLabel={
                  movie && isWatched(movie.id)
                    ? "Mark movie unwatched"
                    : "Mark movie watched"
                }
              >
                <Image
                  source={icons.watchlist}
                  className="size-9"
                  tintColor={movie && isWatched(movie.id) ? "#AB8BFF" : "#fff"}
                />
                <Text className="text-white text-xs font-semibold mt-2">
                  Watched
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg p-3.5 flex flex-row items-center justify-center z-50"
        onPress={() => router.back()}
      >
        <Image
          source={icons.arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;
