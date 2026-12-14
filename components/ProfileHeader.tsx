import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import type { Models } from "react-native-appwrite";
import { colors } from "../constants/colors";
import { icons } from "../constants/icons";

interface ProfileHeaderProps {
  user: Models.User;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <>
      <View className="absolute top-0 left-0 right-0 z-50 h-28 bg-primary">
        <TouchableOpacity
          className="absolute left-5 top-14 z-10 size-10 items-center justify-center"
          onPress={() => router.push("/profile/settings")}
          accessibilityRole="button"
          accessibilityLabel="Open profile settings"
        >
          <Text className="text-white text-2xl">⚙</Text>
        </TouchableOpacity>
        <View className="items-center justify-center px-5 pt-14">
          <Text className="text-white text-lg font-bold" numberOfLines={1}>
            {user.name || "Profile"}
          </Text>
        </View>
      </View>

      <View className="items-center mb-6">
        <View className="bg-dark-100 rounded-full p-5">
          <Image
            source={icons.person}
            className="size-16"
            tintColor={colors.accent}
          />
        </View>
        <Text className="text-light-200 text-sm mt-4 text-center">
          {user.email}
        </Text>
      </View>
    </>
  );
}
