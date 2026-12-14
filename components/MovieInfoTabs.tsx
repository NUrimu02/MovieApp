import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { colors } from "../constants/colors";
import MoviePeopleCarousel from "./MoviePeopleCarousel";

const infoTabs = [
  "Cast",
  "Crew",
  "Budget & Revenue",
  "Genres",
  "Production",
] as const;

type InfoTab = (typeof infoTabs)[number];

interface MovieInfoTabsProps {
  movie: MovieDetails | null;
  credits: MovieCredits | null;
  creditsLoading: boolean;
  creditsError: Error | null;
  activeTab: InfoTab;
  onTabChange: (tab: InfoTab) => void;
}

export type { InfoTab };

export const MovieInfo = ({ label, value }: { label: string; value?: string | number | null }) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-sm mt-2">{value || "N/A"}</Text>
  </View>
);

export default function MovieInfoTabs({
  movie,
  credits,
  creditsLoading,
  creditsError,
  activeTab,
  onTabChange,
}: MovieInfoTabsProps) {
  return (
    <>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-8">
        <View className="flex-row items-center gap-x-2">
          {infoTabs.map((tab) => (
            <Pressable
              key={tab}
              className={`px-3 py-2 border-b-2 ${
                activeTab === tab ? "border-accent" : "border-transparent"
              }`}
              onPress={() => onTabChange(tab)}
            >
              <Text
                className={`text-xs font-semibold ${
                  activeTab === tab ? "text-accent" : "text-light-200"
                }`}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {activeTab === "Budget & Revenue" && (
        <View className="flex-row justify-between w-full">
          <MovieInfo label="Budget" value={`$${(movie?.budget ?? 0) / 1_000_000} million`} />
          <MovieInfo label="Revenue" value={`$${Math.round(movie?.revenue ?? 0) / 1_000_000}`} />
        </View>
      )}
      {activeTab === "Genres" && (
        <View className="flex-row flex-wrap gap-2 mt-5">
          {movie?.genres?.length ? (
            movie.genres.map((genre) => (
              <Pressable
                key={genre.id}
                className="bg-dark-100 rounded-lg px-3 py-2"
                onPress={() =>
                  router.push({
                    pathname: "/genres/[id]",
                    params: { id: String(genre.id), name: genre.name },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`View ${genre.name} movies`}
              >
                <Text className="text-accent text-sm font-semibold">
                  {genre.name}
                </Text>
              </Pressable>
            ))
          ) : (
            <Text className="text-light-200">No genres available.</Text>
          )}
        </View>
      )}
      {activeTab === "Production" && (
        <View className="flex-row flex-wrap gap-2 mt-5">
          {movie?.production_companies?.length ? (
            movie.production_companies.map((company) => (
              <Pressable
                key={company.id}
                className="bg-dark-100 rounded-lg px-3 py-2"
                onPress={() =>
                  router.push({
                    pathname: "/production/[id]",
                    params: { id: String(company.id), name: company.name },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`View ${company.name} movies`}
              >
                <Text className="text-accent text-sm font-semibold">
                  {company.name}
                </Text>
              </Pressable>
            ))
          ) : (
            <Text className="text-light-200">
              No production companies available.
            </Text>
          )}
        </View>
      )}
      {(activeTab === "Cast" || activeTab === "Crew") && (
        <View className="mt-5">
          {creditsLoading && <ActivityIndicator size="small" color={colors.accent} />}
          {creditsError && (
            <Text className="text-red-400">
              Failed to load {activeTab.toLowerCase()}.
            </Text>
          )}
          {!creditsLoading && !creditsError && (
            <MoviePeopleCarousel
              people={activeTab === "Cast" ? credits?.cast ?? [] : credits?.crew ?? []}
            />
          )}
        </View>
      )}
    </>
  );
}
