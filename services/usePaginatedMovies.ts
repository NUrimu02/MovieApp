import { useCallback, useEffect, useRef, useState } from "react";
import { fetchMovies } from "./api";

export default function usePaginatedMovies(query: string, enabled = true) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const requestRef = useRef(0);
  const hasMoreRef = useRef(true);
  const loadingRef = useRef(false);
  const loadingMoreRef = useRef(false);

  const loadPage = useCallback(
    async (nextPage: number, replace = false) => {
      if (
        !enabled ||
        (!replace &&
          (!hasMoreRef.current ||
            loadingRef.current ||
            loadingMoreRef.current))
      ) {
        return;
      }

      const requestId = ++requestRef.current;
      if (replace) {
        loadingMoreRef.current = false;
        setLoadingMore(false);
        loadingRef.current = true;
        setLoading(true);
      } else {
        loadingMoreRef.current = true;
        setLoadingMore(true);
      }
      setError(null);

      try {
        const nextMovies = await fetchMovies({ query, page: nextPage });
        if (requestId !== requestRef.current) return;

        setMovies((current) => {
          if (replace) return nextMovies;
          const existingIds = new Set(current.map((movie) => movie.id));
          return [
            ...current,
            ...nextMovies.filter((movie) => !existingIds.has(movie.id)),
          ];
        });
        setPage(nextPage);
        hasMoreRef.current = nextMovies.length > 0;
        setHasMore(nextMovies.length > 0);
      } catch (fetchError) {
        if (requestId === requestRef.current) {
          setError(
            fetchError instanceof Error
              ? fetchError
              : new Error("Failed to fetch movies"),
          );
        }
      } finally {
        if (requestId === requestRef.current) {
          loadingRef.current = false;
          setLoading(false);
          loadingMoreRef.current = false;
          setLoadingMore(false);
        }
      }
    },
    [enabled, query],
  );

  useEffect(() => {
    if (!enabled) {
      setMovies([]);
      setPage(1);
      hasMoreRef.current = true;
      setHasMore(true);
      setError(null);
      return;
    }

    void loadPage(1, true);
  }, [enabled, loadPage]);

  const loadMore = useCallback(() => {
    void loadPage(page + 1);
  }, [loadPage, page]);

  return {
    movies,
    loading,
    loadingMore,
    error,
    loadMore,
  };
}
