import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MovieCard from "../../../components/MovieCard";
import { icons } from "../../../constants/icons";
import { useAuth } from "../../context/AuthContext";
import { useMovieContext } from "../../context/MovieContext";

const Profile = () => {
  const { user, loading, error, signIn, signUp, signInWithGoogle, signOut } =
    useAuth();
  const { likedMovies, loading: moviesLoading } = useMovieContext();
  const [registering, setRegistering] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password) return;

    setSubmitting(true);
    try {
      if (registering) {
        if (!name.trim()) return;
        await signUp(name.trim(), email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View className="bg-primary flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#AB8BFF" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary px-5 pt-16">
      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-white text-2xl font-bold">{user?.name}</Text>
      </View>

      <KeyboardAvoidingView
        className="flex-1 bg-primary"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
        >
          {user ? (
            <View className="items-center">
              <View className="bg-dark-100 rounded-full p-6">
                <Image
                  source={icons.person}
                  className="size-16"
                  tintColor="#AB8BFF"
                />
              </View>
              <Text className="text-light-200 text-sm mt-5">{user.email}</Text>

              <TouchableOpacity
                className="bg-accent rounded-lg w-full p-4 mt-10 items-center"
                onPress={() => void signOut()}
                accessibilityRole="button"
              >
                <Text className="text-white font-semibold">Sign out</Text>
              </TouchableOpacity>

              {moviesLoading ? (
                <ActivityIndicator
                  size="small"
                  color="#AB8BFF"
                  className="mt-10"
                />
              ) : (
                <>
                  <View className="mt-10">
                    <Text className="text-lg text-white font-bold mt-5 mb-3">
                      Liked Movies
                    </Text>
                    <FlatList
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      ItemSeparatorComponent={() => <View className="w-4" />}
                      className="mb-4 mt-3"
                      keyExtractor={(item) => item.id.toString()}
                      data={likedMovies}
                      renderItem={({ item }) => (
                        <MovieCard {...item} className="w-36" />
                      )}
                      ListEmptyComponent={
                        <Text className="text-light-200">
                          No liked movies yet.
                        </Text>
                      }
                    />
                  </View>
                </>
              )}
            </View>
          ) : (
            <View>
              <Text className="text-white text-3xl font-bold">
                {registering ? "Create account" : "Welcome back"}
              </Text>
              <Text className="text-light-200 mt-2">
                {registering
                  ? "Create an account to save your movie profile."
                  : "Sign in to access your movie profile."}
              </Text>

              {registering && (
                <TextInput
                  className="bg-dark-100 rounded-lg p-4 text-white mt-8"
                  placeholder="Name"
                  placeholderTextColor="#A8B5DB"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              )}
              <TextInput
                className="bg-dark-100 rounded-lg p-4 text-white mt-4"
                placeholder="Email"
                placeholderTextColor="#A8B5DB"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <TextInput
                className="bg-dark-100 rounded-lg p-4 text-white mt-4"
                placeholder="Password"
                placeholderTextColor="#A8B5DB"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {error && <Text className="text-red-400 mt-4">{error}</Text>}

              <TouchableOpacity
                className="bg-accent rounded-lg p-4 mt-6 items-center"
                onPress={() => void handleSubmit()}
                disabled={submitting}
                accessibilityRole="button"
              >
                {submitting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-white font-semibold">
                    {registering ? "Create account" : "Sign in"}
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-dark-100 rounded-lg p-4 mt-3 items-center"
                onPress={() => void handleGoogleSignIn()}
                disabled={submitting}
                accessibilityRole="button"
              >
                <Text className="text-white font-semibold">
                  Continue with Google
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="items-center mt-6"
                onPress={() => setRegistering((current) => !current)}
                accessibilityRole="button"
              >
                <Text className="text-accent font-semibold">
                  {registering
                    ? "Already have an account? Sign in"
                    : "Need an account? Create one"}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Profile;
