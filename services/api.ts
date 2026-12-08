export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchMovies = async ({
  query,
  page = 1,
}: {
  query: string;
  page?: number;
}): Promise<Movie[]> => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc&page=${page}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    //@ts-ignore
    throw new Error("Failed to fetch movies", response.statusText);
  }

  const data = await response.json();

  return data.results;
};

export const fetchMoviesByGenre = async (
  genreId: string,
  page = 1,
): Promise<Movie[]> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/discover/movie?with_genres=${encodeURIComponent(
      genreId,
    )}&sort_by=popularity.desc&page=${page}`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies by genre");
  }

  const data = await response.json();
  return data.results;
};

export const fetchMoviesByCompany = async (
  companyId: string,
  page = 1,
): Promise<Movie[]> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/discover/movie?with_companies=${encodeURIComponent(
      companyId,
    )}&sort_by=popularity.desc&page=${page}`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch production company movies");
  }

  const data = await response.json();
  return data.results;
};

export const fetchMovieDetails = async (
  moveiId: string,
): Promise<MovieDetails> => {
  try {
    const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${moveiId}`, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const fetchMovieCredits = async (
  movieId: string,
): Promise<MovieCredits> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/movie/${movieId}/credits?language=en-US`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie credits");
  }

  return response.json();
};

export const fetchPersonDetails = async (
  personId: string,
): Promise<PersonDetails> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/person/${personId}?language=en-US`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch person details");
  }

  return response.json();
};

export const fetchPersonCredits = async (
  personId: string,
): Promise<PersonCredits> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/person/${personId}/combined_credits?language=en-US`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch person filmography");
  }

  return response.json();
};

export const getReviewAvatarUrl = (avatarPath?: string | null) => {
  if (!avatarPath) return null;
  if (avatarPath.startsWith("/https://")) return avatarPath.slice(1);
  if (avatarPath.startsWith("http")) return avatarPath;
  return `https://image.tmdb.org/t/p/w92${avatarPath}`;
};

export const fetchMovieReviews = async (
  movieId: string,
): Promise<MovieReviews[]> => {
  const response = await fetch(
    `${TMDB_CONFIG.BASE_URL}/movie/${movieId}/reviews?language=en-US&page=1`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie reviews");
  }

  const data = await response.json();
  return data.results;
};
