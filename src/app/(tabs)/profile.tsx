import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import ProfileAuthForm from "../../../components/ProfileAuthForm";
import ProfileFavoriteMovies from "../../../components/ProfileFavoriteMovies";
import ProfileHeader from "../../../components/ProfileHeader";
import ProfileListMenu from "../../../components/ProfileListMenu";
import { colors } from "../../../constants/colors";
import { useAuth } from "../../context/AuthContext";
import { useMovieContext } from "../../context/MovieContext";

const Profile = () => {
  const { user, loading, error, signIn, signUp, signInWithGoogle } =
    useAuth();
  const {
    favoriteMovies: storedFavoriteMovies,
    loading: moviesLoading,
  } = useMovieContext();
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
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary px-5 pt-28">
      {user && <ProfileHeader user={user} />}

      <KeyboardAvoidingView
        className="flex-1 bg-primary"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 160 }}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
        >
          {user ? (
            <>
              <ProfileHeader user={user} />
              <ProfileFavoriteMovies
                movies={storedFavoriteMovies}
                loading={moviesLoading}
                onChooseMovie={() => router.push("/search")}
              />
              {!moviesLoading && <ProfileListMenu />}
            </>
          ) : (
            <ProfileAuthForm
              registering={registering}
              name={name}
              email={email}
              password={password}
              error={error}
              submitting={submitting}
              onNameChange={setName}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
              onSubmit={() => void handleSubmit()}
              onGoogleSignIn={() => void handleGoogleSignIn()}
              onToggleRegistering={() =>
                setRegistering((current) => !current)
              }
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>

    </View>
  );
};

export default Profile;
