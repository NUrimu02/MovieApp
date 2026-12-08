import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MovieInfoTabs, {
  MovieInfo,
  type InfoTab,
} from "../../../components/MovieInfoTabs";
import MovieActionsModal from "../../../components/MovieActionsModal";
import MovieReviewsSection from "../../../components/MovieReviewsSection";
import { icons } from "../../../constants/icons";
import {
  fetchMovieCredits,
  fetchMovieDetails,
  fetchMovieReviews,
} from "../../../services/api";
import useFetch from "../../../services/useFetch";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const [actionsOpen, setActionsOpen] = useState(false);
  const [showScrolledTitle, setShowScrolledTitle] = useState(false);
  const [titleOpacity] = useState(() => new Animated.Value(0));
  const [activeInfoTab, setActiveInfoTab] =
    useState<InfoTab>("Cast");

  const { data: movie } = useFetch(
    () => fetchMovieDetails(id as string),
    true,
    [id],
  );
  const {
    data: reviews,
    loading: reviewsLoading,
    error: reviewsError,
  } = useFetch(() => fetchMovieReviews(id as string), true, [id]);
  const {
    data: credits,
    loading: creditsLoading,
    error: creditsError,
  } = useFetch(() => fetchMovieCredits(id as string), true, [id]);

  useEffect(() => {
    Animated.timing(titleOpacity, {
      toValue: showScrolledTitle ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [showScrolledTitle, titleOpacity]);

  return (
    <View className="bg-primary flex-1">
      <Pressable
        className="absolute top-16 left-5 z-[60]"
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text
          className={`font-semibold ${
            showScrolledTitle ? "text-accent" : "text-white"
          }`}
        >
          Back
        </Text>
      </Pressable>

      <Animated.View
        pointerEvents={showScrolledTitle ? "auto" : "none"}
        className="absolute top-0 left-0 right-0 z-50 h-28 bg-primary/95"
        style={{ opacity: titleOpacity }}
      >
        <View className="flex-row items-center justify-between px-5 pt-14">
          <View className="w-10" />
          <Text
            className="text-white text-lg font-bold flex-1 text-center mx-4"
            numberOfLines={1}
          >
            {movie?.title}
          </Text>
          <View className="w-10" />
        </View>
      </Animated.View>

      <ScrollView
        onScroll={({ nativeEvent }) =>
          setShowScrolledTitle(nativeEvent.contentOffset.y > 120)
        }
        scrollEventThrottle={100}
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

          <MovieInfoTabs
            movie={movie}
            credits={credits}
            creditsLoading={creditsLoading}
            creditsError={creditsError}
            activeTab={activeInfoTab}
            onTabChange={setActiveInfoTab}
          />

          <MovieReviewsSection
            movie={movie}
            movieId={id ?? ""}
            reviews={reviews}
            loading={reviewsLoading}
            error={reviewsError}
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        className="absolute top-14 right-5 z-[60] size-10 rounded-full bg-dark-100 items-center justify-center"
        onPress={() => setActionsOpen(true)}
        disabled={!movie}
        accessibilityRole="button"
        accessibilityLabel="Open movie actions"
        accessibilityHint="Opens watchlist, like, watched, rating, and review actions"
      >
        <Text className="text-white text-2xl font-bold">...</Text>
      </TouchableOpacity>

      {movie && (
        <MovieActionsModal
          movie={movie}
          visible={actionsOpen}
          onClose={() => setActionsOpen(false)}
        />
      )}

    </View>
  );
};

export default MovieDetails;
