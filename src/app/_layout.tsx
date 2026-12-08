import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { AuthProvider } from "../context/AuthContext";
import { MovieProvider } from "../context/MovieContext";
import "./globals.css";

export default function RootLayout() {
  return (
    <AuthProvider>
      <MovieProvider>
        <Stack>
          <StatusBar hidden={true} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="movies/[id]" options={{ headerShown: false }} />
          <Stack.Screen
            name="movies/[id]/reviews"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="people/[id]"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="genres/[id]"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="production/[id]"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="profile/[list]"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="profile/settings"
            options={{ headerShown: false }}
          />
        </Stack>
      </MovieProvider>
    </AuthProvider>
  );
}
