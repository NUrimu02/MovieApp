import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  ID,
  OAuthProvider,
  type Models,
} from "react-native-appwrite";
import { account, getCurrentUser } from "../../services/appwrite";

WebBrowser.maybeCompleteAuthSession();

interface AuthContextValue {
  user: Models.User | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<Models.User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUser = async () => {
    setUser(await getCurrentUser());
    setLoading(false);
  };

  useEffect(() => {
    getCurrentUser().then((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  const signIn = async (email: string, password: string) => {
    setError(null);
    try {
      await account.createEmailPasswordSession({ email, password });
      await refreshUser();
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    setError(null);
    try {
      await account.create({
        userId: ID.unique(),
        name,
        email,
        password,
      });
      await account.createEmailPasswordSession({ email, password });
      await refreshUser();
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  const signInWithGoogle = async () => {
    setError(null);
    try {
      const redirectUri = makeRedirectUri({
        scheme: `appwrite-callback-${projectId}`,
      });
      const oauthUrl = account.createOAuth2Token({
        provider: OAuthProvider.Google,
        success: redirectUri,
        failure: redirectUri,
      });

      if (!oauthUrl) throw new Error("Could not start Google sign-in");

      const result = await WebBrowser.openAuthSessionAsync(
        oauthUrl.toString(),
        redirectUri,
      );

      if (result.type !== "success") return;

      const callbackUrl = new URL(result.url);
      const userId = callbackUrl.searchParams.get("userId");
      const secret = callbackUrl.searchParams.get("secret");

      if (!userId || !secret) {
        throw new Error("Google sign-in was not completed");
      }

      await account.createSession({ userId, secret });
      await refreshUser();
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  const signOut = async () => {
    setError(null);
    await account.deleteSession("current");
    setUser(null);
  };

  const value = {
    user,
    loading,
    error,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
