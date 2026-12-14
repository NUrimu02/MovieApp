import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const lists = ["Likes", "Films", "Reviews"] as const;

export default function ProfileListMenu() {
  return (
    <View className="mt-8">
      {lists.map((list) => (
        <Pressable
          key={list}
          className="flex-row items-center justify-between border-b border-dark-100 py-5"
          onPress={() =>
            router.push({
              pathname: "/profile/[list]",
              params: { list },
            })
          }
          accessibilityRole="button"
          accessibilityLabel={`Open ${list.toLowerCase()} list`}
        >
          <Text className="text-white text-lg font-semibold">{list}</Text>
          <Text className="text-accent text-xl">›</Text>
        </Pressable>
      ))}
    </View>
  );
}
