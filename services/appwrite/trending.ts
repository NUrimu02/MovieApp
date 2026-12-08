import { ID, Query } from "react-native-appwrite";
import {
  COLLECTION_ID,
  DATABASE_ID,
  database,
} from "./client";

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("movie_id", movie.id),
    ]);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        { count: existingMovie.count + 1 },
      );
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      });
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);
    const moviesById = new Map<number, TrendingMovie>();

    for (const document of result.documents) {
      const movieId = Number(document.movie_id);
      if (!Number.isInteger(movieId)) continue;

      const movie = document as unknown as TrendingMovie;
      const existingMovie = moviesById.get(movieId);

      if (existingMovie) {
        existingMovie.count += Number(movie.count) || 0;
      } else {
        moviesById.set(movieId, {
          ...movie,
          movie_id: movieId,
          count: Number(movie.count) || 0,
        });
      }
    }

    return Array.from(moviesById.values())
      .sort((first, second) => second.count - first.count)
      .slice(0, 5);
  } catch (error) {
    console.log(error);
    return undefined;
  }
};
