import { useMovieContext } from "@/context/MovieContext";
import { FlatList, Image, ScrollView, Text, View } from "react-native";
import MovieCard from "../../../components/MovieCard";
import { icons } from "../../../constants/icons";

const Saved = () => {
  const { watchlist, loading } = useMovieContext();

  if (loading) return null;

  if (watchlist.length === 0) {
    return (
      <View className="bg-primary flex-1 px-10">
        <View className="flex justify-center items-center flex-1 flex-col gap-5">
          <Image source={icons.save} className="size-10" tintColor="#Fff" />
          <Text className="text-gray-500">There is no movie saved</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="bg-primary flex-1 px-5 pt-16">
      <Text className="text-white text-xl font-bold mb-4">WatchList</Text>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        <FlatList
          data={watchlist}
          renderItem={({ item }) => <MovieCard {...item} />}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            marginBottom: 10,
          }}
          className="mt-2 pb-32"
          scrollEnabled={false}
        />
      </ScrollView>
    </View>
  );
};

export default Saved;
