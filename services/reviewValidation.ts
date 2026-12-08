export const validateReview = (content: string, rating: number) => {
  if (!content.trim()) throw new Error("Review content is required");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be an integer from 1 to 5");
  }
};
