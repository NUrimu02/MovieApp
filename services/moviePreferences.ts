import type { MovieItem } from "../src/context/MovieContext";

export const toggleMovieInList = (
  list: MovieItem[],
  movie: MovieItem,
): MovieItem[] =>
  list.some((item) => item.id === movie.id)
    ? list.filter((item) => item.id !== movie.id)
    : [...list, movie];
