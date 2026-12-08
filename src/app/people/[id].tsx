import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import MovieCard from "../../../components/MovieCard";
import { colors } from "../../../constants/colors";
import { icons } from "../../../constants/icons";
import { fetchPersonCredits, fetchPersonDetails } from "../../../services/api";
import useFetch from "../../../services/useFetch";

export default function PersonDetails() {
  const { id } = useLocalSearchParams();
  const [showScrolledTitle, setShowScrolledTitle] = useState(false);
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const { data: person, loading: personLoading, error: personError } = useFetch(
    () => fetchPersonDetails(id as string),
    true,
    [id],
  );
  const {
    data: credits,
    loading: creditsLoading,
    error: creditsError,
  } = useFetch(() => fetchPersonCredits(id as string), true, [id]);
  const filmography = credits
    ? [...credits.cast, ...credits.crew].slice(0, 30)
    : [];
  const movieFilmography = filmography.filter(
    (credit) => credit.media_type === "movie",
  );

  useEffect(() => {
    Animated.timing(titleOpacity, {
      toValue: showScrolledTitle ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [showScrolledTitle, titleOpacity]);

  if (personLoading) {
    return (
      <View className="flex-1 bg-primary items-center justify-center">
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="flex-row items-center justify-between mb-6">
        <Pressable onPress={() => router.back()}>
          <Text
            className={`font-semibold ${
              showScrolledTitle ? "text-accent" : "text-white"
            }`}
          >
            Back
          </Text>
        </Pressable>
        <Animated.View
          className="flex-1 items-center"
          style={{ opacity: titleOpacity }}
        >
          <Text className="text-white text-lg font-bold" numberOfLines={1}>
            {person?.name}
          </Text>
        </Animated.View>
        <View className="w-10" />
      </View>

      <FlatList
        data={movieFilmography}
        numColumns={3}
        keyExtractor={(item) =>
          `${item.media_type}-${item.id}-${item.title ?? item.name}`
        }
        renderItem={({ item }) => (
          <MovieCard
            id={item.id}
            poster_path={item.poster_path}
            title={item.title ?? item.name ?? "Untitled"}
            vote_average={item.vote_average}
            release_date={item.release_date ?? ""}
          />
        )}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 16,
          marginBottom: 10,
        }}
        onScroll={({ nativeEvent }) =>
          setShowScrolledTitle(nativeEvent.contentOffset.y > 120)
        }
        scrollEventThrottle={100}
        contentContainerStyle={{ paddingBottom: 80 }}
        ListHeaderComponent={
          personError ? (
            <Text className="text-red-400">{personError.message}</Text>
          ) : person ? (
            <View>
              <View className="items-center">
                <Image
                  source={
                    person.profile_path
                      ? {
                          uri: `https://image.tmdb.org/t/p/w342${person.profile_path}`,
                        }
                      : icons.person
                  }
                  className="size-36 rounded-full"
                  tintColor={person.profile_path ? undefined : colors.accent}
                />
                <Text className="text-white text-2xl font-bold mt-4">
                  {person.name}
                </Text>
                <Text className="text-light-200 mt-1">
                  {person.known_for_department}
                </Text>
              </View>

              {(person.birthday || person.place_of_birth) && (
                <View className="mt-8">
                  {person.birthday && (
                    <Text className="text-light-200">
                      Born:{" "}
                      <Text className="text-white">{person.birthday}</Text>
                    </Text>
                  )}
                  {person.place_of_birth && (
                    <Text className="text-light-200 mt-2">
                      From:{" "}
                      <Text className="text-white">
                        {person.place_of_birth}
                      </Text>
                    </Text>
                  )}
                </View>
              )}

              {person.biography && (
                <View className="mt-8">
                  <Text className="text-white text-xl font-bold mb-3">
                    Biography
                  </Text>
                  <Text className="text-light-200 leading-6">
                    {person.biography}
                  </Text>
                </View>
              )}

              <Text className="text-white text-xl font-bold mt-8 mb-3">
                Filmography
              </Text>
              {creditsLoading && (
                <ActivityIndicator size="small" color={colors.accent} />
              )}
              {creditsError && (
                <Text className="text-red-400">{creditsError.message}</Text>
              )}
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          !creditsLoading && !creditsError ? (
            <Text className="text-light-200">
              No movie filmography available.
            </Text>
          ) : undefined
        }
      />
    </View>
  );
}
