import {
  ID,
  Permission,
  Query,
  Role,
  type Models,
} from "react-native-appwrite";
import {
  DATABASE_ID,
  REVIEWS_COLLECTION_ID,
  database,
} from "./client";

export interface UserReviewInput {
  userName: string;
  user_id: string;
  movie_id: number;
  rating: number;
  content: string;
}

export type UserReview = Models.Document & UserReviewInput;

const validateReview = (content: string, rating: number) => {
  if (!content.trim()) throw new Error("Review content is required");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be an integer from 1 to 5");
  }
};

export const createUserReview = async (
  review: UserReviewInput,
): Promise<UserReview> => {
  validateReview(review.content, review.rating);

  return database.createDocument<UserReview>(
    DATABASE_ID,
    REVIEWS_COLLECTION_ID,
    ID.unique(),
    review,
    [
      Permission.read(Role.any()),
      Permission.update(Role.user(review.user_id)),
      Permission.delete(Role.user(review.user_id)),
    ],
  );
};

export const listUserReviews = async (
  userId: string,
): Promise<UserReview[]> => {
  const result = await database.listDocuments<UserReview>(
    DATABASE_ID,
    REVIEWS_COLLECTION_ID,
    [Query.equal("user_id", userId), Query.orderDesc("$createdAt")],
  );

  return result.documents;
};

export const listMovieReviews = async (
  movieId: number,
): Promise<UserReview[]> => {
  const result = await database.listDocuments<UserReview>(
    DATABASE_ID,
    REVIEWS_COLLECTION_ID,
    [Query.equal("movie_id", movieId), Query.orderDesc("$createdAt")],
  );

  return result.documents;
};

export const updateUserReview = async (
  reviewId: string,
  content: string,
  rating: number,
): Promise<UserReview> => {
  validateReview(content, rating);

  return database.updateDocument<UserReview>(
    DATABASE_ID,
    REVIEWS_COLLECTION_ID,
    reviewId,
    { content, rating },
  );
};

export const deleteUserReview = async (reviewId: string) => {
  await database.deleteDocument(
    DATABASE_ID,
    REVIEWS_COLLECTION_ID,
    reviewId,
  );
};
