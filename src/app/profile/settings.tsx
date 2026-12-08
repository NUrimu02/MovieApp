import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function ProfileSettings() {
  const { user, signOut } = useAuth();

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="relative items-center justify-center mb-6 h-8">
        <Text className="text-white text-xl font-bold">Settings</Text>
        <TouchableOpacity
          className="absolute left-0"
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text className="text-accent font-semibold">Back</Text>
        </TouchableOpacity>
      </View>

      {user && (
        <View className="bg-dark-100 rounded-xl p-4">
          <Text className="text-white font-semibold">{user.name || "Movie fan"}</Text>
          <Text className="text-light-200 text-sm mt-1">{user.email}</Text>
        </View>
      )}

      <TouchableOpacity
        className="border-b border-dark-100 py-5 mt-5"
        onPress={() => void signOut()}
        accessibilityRole="button"
        accessibilityLabel="Sign out"
      >
        <Text className="text-red-400 text-lg font-semibold">Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}
