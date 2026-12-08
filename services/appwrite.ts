export { account, getCurrentUser } from "./appwrite/client";
export { getTrendingMovies, updateSearchCount } from "./appwrite/trending";
export {
  createUserReview,
  deleteUserReview,
  listMovieReviews,
  listUserReviews,
  updateUserReview,
} from "./appwrite/reviews";
export type { UserReview, UserReviewInput } from "./appwrite/reviews";

