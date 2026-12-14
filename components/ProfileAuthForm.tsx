import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ProfileAuthFormProps {
  registering: boolean;
  name: string;
  email: string;
  password: string;
  error: string | null;
  submitting: boolean;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
  onGoogleSignIn: () => void;
  onToggleRegistering: () => void;
}

export default function ProfileAuthForm({
  registering,
  name,
  email,
  password,
  error,
  submitting,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onGoogleSignIn,
  onToggleRegistering,
}: ProfileAuthFormProps) {
  return (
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
          onChangeText={onNameChange}
          autoCapitalize="words"
        />
      )}
      <TextInput
        className="bg-dark-100 rounded-lg p-4 text-white mt-4"
        placeholder="Email"
        placeholderTextColor="#A8B5DB"
        value={email}
        onChangeText={onEmailChange}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        className="bg-dark-100 rounded-lg p-4 text-white mt-4"
        placeholder="Password"
        placeholderTextColor="#A8B5DB"
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
      />

      {error && <Text className="text-red-400 mt-4">{error}</Text>}

      <TouchableOpacity
        className="bg-accent rounded-lg p-4 mt-6 items-center"
        onPress={onSubmit}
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
        onPress={onGoogleSignIn}
        disabled={submitting}
        accessibilityRole="button"
      >
        <Text className="text-white font-semibold">Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="items-center mt-6"
        onPress={onToggleRegistering}
        accessibilityRole="button"
      >
        <Text className="text-accent font-semibold">
          {registering
            ? "Already have an account? Sign in"
            : "Need an account? Create one"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
