import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View,
} from "react-native";
import MovieCard from "../../../components/MovieCard";
import SearchBar from "../../../components/SearchBar";
import TrendingCard from "../../../components/TrendingCard";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";
import { getTrendingMovies } from "../../../services/appwrite";
import useFetch from "../../../services/useFetch";
import usePaginatedMovies from "../../../services/usePaginatedMovies";

const renderMovieItem = ({ item }: { item: Movie }) => (
  <MovieCard {...item} />
);

const renderTrendingItem = ({
  item,
  index,
}: {
  item: TrendingMovie;
  index: number;
}) => <TrendingCard movie={item} index={index} />;

const renderTrendingSeparator = () => <View className="w-4" />;

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendindLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies);

  const {
    movies,
    loading: moviesLoading,
    loadingMore: moviesLoadingMore,
    error: moviesError,
    loadMore,
  } = usePaginatedMovies("");

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <FlatList
        data={movies}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        initialNumToRender={9}
        maxToRenderPerBatch={9}
        updateCellsBatchingPeriod={50}
        windowSize={5}
        removeClippedSubviews
        className="flex-1 px-5"
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 20,
          paddingRight: 5,
          marginBottom: 10,
        }}
        contentContainerStyle={{ paddingBottom: 120 }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={
          <View>
            <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
              value=""
              onChangeText={() => {}}
            />

            {trendindLoading ? (
              <ActivityIndicator size="small" color="#0000ff" className="mt-8" />
            ) : trendingError ? (
              <Text className="text-red-500 mt-8">
                {trendingError.message}
              </Text>
            ) : trendingMovies ? (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mt-5 mb-3">
                  Trending Movies
                </Text>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  ItemSeparatorComponent={renderTrendingSeparator}
                  initialNumToRender={5}
                  maxToRenderPerBatch={5}
                  windowSize={3}
                  removeClippedSubviews
                  data={trendingMovies}
                  renderItem={renderTrendingItem}
                  keyExtractor={(item) => item.movie_id.toString()}
                />
              </View>
            ) : null}

            <Text className="text-lg text-white font-bold mt-8 mb-3">
              Latest Movies
            </Text>
            {moviesLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-8"
              />
            )}
            {moviesError && (
              <Text className="text-red-500">{moviesError.message}</Text>
            )}
          </View>
        }
        ListFooterComponent={
          moviesLoadingMore ? (
            <ActivityIndicator size="small" color="#0000ff" className="my-4" />
          ) : undefined
        }
      />
    </View>
  );
}
