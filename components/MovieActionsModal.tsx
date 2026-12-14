import {
  Image,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import UserReviews from "./UserReviews";
import { colors } from "../constants/colors";
import { icons } from "../constants/icons";
import { useMovieContext } from "../src/context/MovieContext";

interface MovieActionsModalProps {
  movie: MovieDetails;
  visible: boolean;
  onClose: () => void;
}

export default function MovieActionsModal({
  movie,
  visible,
  onClose,
}: MovieActionsModalProps) {
  const {
    isInWatchlist,
    isLiked,
    isFavorite,
    isWatched,
    toggleWatchlist,
    toggleLiked,
    toggleFavorite,
    toggleWatched,
  } = useMovieContext();

  const movieItem = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        <Pressable className="absolute inset-0 bg-black/60" onPress={onClose} />
        <View className="bg-dark-100 rounded-t-3xl px-5 pt-5 pb-10">
          <View className="self-center w-12 h-1 rounded-full bg-light-300 mb-5" />
          <Text
            className="text-white text-xl font-bold mb-4"
            accessibilityRole="header"
          >
            {movie.title}
          </Text>

          <View className="flex-row justify-center items-center gap-6">
            <TouchableOpacity
              className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
              onPress={() => {
                toggleWatchlist(movieItem);
                onClose();
              }}
              accessibilityRole="button"
              accessibilityLabel={
                isInWatchlist(movie.id)
                  ? "Remove from watchlist"
                  : "Add to watchlist"
              }
              accessibilityHint="Adds or removes this movie from your watchlist"
              accessibilityState={{ selected: isInWatchlist(movie.id) }}
            >
              <Image
                source={isInWatchlist(movie.id) ? icons.saved : icons.save}
                className="size-9"
                tintColor="#fff"
              />
              <Text className="text-white text-xs font-semibold mt-2">
                Watchlist
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
              onPress={() => {
                toggleLiked(movieItem);
                onClose();
              }}
              accessibilityRole="button"
              accessibilityLabel={
                isLiked(movie.id) ? "Unlike movie" : "Like movie"
              }
              accessibilityHint="Adds or removes this movie from your liked movies"
              accessibilityState={{ selected: isLiked(movie.id) }}
            >
              <Image
                source={isLiked(movie.id) ? icons.liked : icons.like}
                className="size-9"
                tintColor="#fff"
              />
              <Text className="text-white text-xs font-semibold mt-2">
                Like
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-dark-100 rounded-2xl p-5 min-w-[96px] items-center justify-center"
              onPress={() => {
                toggleWatched(movieItem);
                onClose();
              }}
              accessibilityRole="button"
              accessibilityLabel={
                isWatched(movie.id)
                  ? "Mark movie unwatched"
                  : "Mark movie watched"
              }
              accessibilityHint="Marks or unmarks this movie as watched"
              accessibilityState={{ selected: isWatched(movie.id) }}
            >
              <Image
                source={icons.watchlist}
                className="size-9"
                tintColor={isWatched(movie.id) ? colors.accent : "#fff"}
              />
              <Text className="text-white text-xs font-semibold mt-2">
                Watched
              </Text>
            </TouchableOpacity>
          </View>

          <View className="items-center mt-3">
            <TouchableOpacity
              className="bg-dark-100 rounded-2xl p-4 min-w-[96px] items-center justify-center"
              onPress={() => {
                toggleFavorite(movieItem);
                onClose();
              }}
              accessibilityRole="button"
              accessibilityLabel={
                isFavorite(movie.id)
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
              accessibilityHint="Adds or removes this movie from your favorite movies"
              accessibilityState={{ selected: isFavorite(movie.id) }}
            >
              <Image
                source={icons.star}
                className="size-8"
                tintColor={isFavorite(movie.id) ? colors.accent : "#fff"}
              />
              <Text className="text-white text-xs font-semibold mt-2">
                Favorite
              </Text>
            </TouchableOpacity>
          </View>

          <UserReviews movieId={movie.id} showReviews={false} />
        </View>
      </View>
    </Modal>
  );
}
