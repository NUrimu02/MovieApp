import { router } from "expo-router";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { icons } from "../constants/icons";

interface MoviePeopleCarouselProps {
  people: (MovieCastMember | MovieCrewMember)[];
}

type MoviePeopleCarouselItem = (MovieCastMember | MovieCrewMember) & {
  roles: string[];
};

export default function MoviePeopleCarousel({
  people,
}: MoviePeopleCarouselProps) {
  const peopleById = new Map<number, MoviePeopleCarouselItem>();

  for (const person of people) {
    const role = "character" in person ? person.character : person.job;
    const existingPerson = peopleById.get(person.id);

    if (existingPerson) {
      if (!existingPerson.roles.includes(role)) {
        existingPerson.roles.push(role);
      }
    } else {
      peopleById.set(person.id, { ...person, roles: [role] });
    }
  }

  return (
    <FlatList<MoviePeopleCarouselItem>
      horizontal
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ paddingBottom: 4 }}
      showsHorizontalScrollIndicator={false}
      data={Array.from(peopleById.values())}
      keyExtractor={(person) => String(person.id)}
      ItemSeparatorComponent={() => <View className="w-4" />}
      renderItem={({ item }) => (
        <Pressable
          className="w-28"
          onPress={() =>
            router.push({
              pathname: "/people/[id]",
              params: { id: String(item.id) },
            })
          }
        >
          <Image
            source={
              item.profile_path
                ? {
                    uri: `https://image.tmdb.org/t/p/w185${item.profile_path}`,
                  }
                : icons.person
            }
            className="size-24 rounded-xl"
            tintColor={item.profile_path ? undefined : colors.accent}
          />
          <Text
            className="text-white text-xs font-bold mt-2"
            numberOfLines={2}
          >
            {item.name}
          </Text>
          <Text className="text-light-200 text-xs mt-1" numberOfLines={2}>
            {item.roles.join(", ")}
          </Text>
        </Pressable>
      )}
      ListEmptyComponent={
        <Text className="text-light-200">No people available.</Text>
      }
    />
  );
}
