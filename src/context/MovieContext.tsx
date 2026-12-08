import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { account } from "../../services/appwrite";
import { useAuth } from "./AuthContext";

export interface MovieItem {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

interface MovieContextValue {
  watchlist: MovieItem[];
  likedMovies: MovieItem[];
  favoriteMovies: MovieItem[];
  watchedMovies: MovieItem[];
  loading: boolean;
  isInWatchlist: (movieId: number) => boolean;
  isLiked: (movieId: number) => boolean;
  isFavorite: (movieId: number) => boolean;
  isWatched: (movieId: number) => boolean;
  toggleWatchlist: (movie: MovieItem) => void;
  toggleLiked: (movie: MovieItem) => void;
  toggleFavorite: (movie: MovieItem) => void;
  toggleWatched: (movie: MovieItem) => void;
}

interface MoviePreferences {
  watchlist?: MovieItem[];
  likedMovies?: MovieItem[];
  favoriteMovies?: MovieItem[];
  watchedMovies?: MovieItem[];
}

const MovieContext = createContext<MovieContextValue | undefined>(undefined);

export function MovieProvider({ children }: PropsWithChildren) {
  const { user, loading: authLoading } = useAuth();
  const [watchlist, setWatchlist] = useState<MovieItem[]>([]);
  const [likedMovies, setLikedMovies] = useState<MovieItem[]>([]);
  const [favoriteMovies, setFavoriteMovies] = useState<MovieItem[]>([]);
  const [watchedMovies, setWatchedMovies] = useState<MovieItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    if (authLoading) return;

    const loadPreferences = async () => {
      if (!user) {
        setWatchlist([]);
        setLikedMovies([]);
        setFavoriteMovies([]);
        setWatchedMovies([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const preferences = await account.getPrefs<MoviePreferences>();
        if (cancelled) return;
        setWatchlist(preferences.watchlist ?? []);
        setLikedMovies(preferences.likedMovies ?? []);
        setFavoriteMovies(preferences.favoriteMovies ?? []);
        setWatchedMovies(preferences.watchedMovies ?? []);
      } catch (error) {
        console.error("Failed to load movie preferences", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadPreferences();

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const isInList = useCallback(
    (list: MovieItem[], movieId: number) =>
      list.some((movie) => movie.id === movieId),
    [],
  );

  const saveList = useCallback(
    (key: keyof MoviePreferences, list: MovieItem[]) => {
      void account.updatePrefs({ [key]: list }).catch((error) => {
        console.error("Failed to save movie preference", error);
      });
    },
    [],
  );

  const toggleList = useCallback(
    (
      movie: MovieItem,
      setList: Dispatch<SetStateAction<MovieItem[]>>,
      key: keyof MoviePreferences,
    ) => {
      if (!user) return;

      setList((current) => {
        const next = isInList(current, movie.id)
          ? current.filter((item) => item.id !== movie.id)
          : [...current, movie];
        saveList(key, next);
        return next;
      });
    },
    [isInList, saveList, user],
  );

  const toggleWatchlist = useCallback(
    (movie: MovieItem) => toggleList(movie, setWatchlist, "watchlist"),
    [toggleList],
  );

  const toggleLiked = useCallback(
    (movie: MovieItem) => toggleList(movie, setLikedMovies, "likedMovies"),
    [toggleList],
  );

  const toggleFavorite = useCallback(
    (movie: MovieItem) => toggleList(movie, setFavoriteMovies, "favoriteMovies"),
    [toggleList],
  );

  const toggleWatched = useCallback(
    (movie: MovieItem) => toggleList(movie, setWatchedMovies, "watchedMovies"),
    [toggleList],
  );

  const value = useMemo(
    () => ({
      watchlist,
      likedMovies,
      favoriteMovies,
      watchedMovies,
      loading,
      isInWatchlist: (movieId: number) => isInList(watchlist, movieId),
      isLiked: (movieId: number) => isInList(likedMovies, movieId),
      isFavorite: (movieId: number) => isInList(favoriteMovies, movieId),
      isWatched: (movieId: number) => isInList(watchedMovies, movieId),
      toggleWatchlist,
      toggleLiked,
      toggleFavorite,
      toggleWatched,
    }),
    [
      watchlist,
      likedMovies,
      favoriteMovies,
      watchedMovies,
      loading,
      isInList,
      toggleWatchlist,
      toggleLiked,
      toggleFavorite,
      toggleWatched,
    ],
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}

export function useMovieContext() {
  const context = useContext(MovieContext);

  if (!context) {
    throw new Error("useMovieContext must be used inside MovieProvider");
  }

  return context;
}
