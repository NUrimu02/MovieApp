import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { MovieProvider } from "../context/MovieContext";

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
        </Stack>
      </MovieProvider>
    </AuthProvider>
  );
}
