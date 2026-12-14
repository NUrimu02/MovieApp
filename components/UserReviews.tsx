import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  createUserReview,
  deleteUserReview,
  listMovieReviews,
  type UserReview,
  updateUserReview,
} from "../services/appwrite";
import { useAuth } from "../src/context/AuthContext";

interface UserReviewsProps {
  movieId: number;
  showComposer?: boolean;
  showReviews?: boolean;
}

export default function UserReviews({
  movieId,
  showComposer = true,
  showReviews = true,
}: UserReviewsProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<UserReview[]>([]);
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      setReviews(await listMovieReviews(movieId));
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Failed to load user reviews",
      );
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  useEffect(() => {
    if (!showReviews) return;

    const timeout = setTimeout(() => void loadReviews(), 0);
    return () => clearTimeout(timeout);
  }, [loadReviews, showReviews]);

  const resetForm = () => {
    setContent("");
    setRating(0);
    setEditingReviewId(null);
  };

  const submitReview = async () => {
    if (!user) return;

    setSaving(true);
    setError(null);
    try {
      if (editingReviewId) {
        await updateUserReview(editingReviewId, content, rating);
      } else {
        await createUserReview({
          user_id: user.$id,
          userName: user.name || user.email,
          movie_id: movieId,
          rating,
          content,
        });
      }
      resetForm();
      await loadReviews();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Failed to save review",
      );
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (review: UserReview) => {
    setEditingReviewId(review.$id);
    setContent(review.content);
    setRating(review.rating);
  };

  const confirmDelete = (reviewId: string) => {
    Alert.alert("Delete review?", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => void deleteReview(reviewId),
      },
    ]);
  };

  const deleteReview = async (reviewId: string) => {
    setError(null);
    try {
      await deleteUserReview(reviewId);
      if (editingReviewId === reviewId) resetForm();
      await loadReviews();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Failed to delete review",
      );
    }
  };

  return (
    <View>
      {showComposer && user ? (
        <>
          <View className="bg-dark-100 rounded-xl p-2 mb-3">
            <Text className="text-white font-bold mb-3">Rate</Text>
            <View className="flex-row items-center justify-center gap-x-1">
              {[1, 2, 3, 4, 5].map((value) => (
                <Pressable
                  key={value}
                  onPress={() => setRating(value)}
                  accessibilityRole="button"
                  accessibilityLabel={`Rate ${value} out of 5`}
                >
                  <Text
                    className={
                      value <= rating
                        ? "text-accent text-5xl"
                        : "text-light-300 text-5xl"
                    }
                  >
                    ★
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View className="bg-dark-100 rounded-xl p-4 mb-5">
            <Text className="text-white font-bold mb-3">
              {editingReviewId ? "Edit your review" : "Write a review"}
            </Text>
            <TextInput
              className="bg-primary rounded-lg p-3 text-white min-h-24"
              placeholder="Share your thoughts..."
              placeholderTextColor="#9CA4AB"
              multiline
              value={content}
              onChangeText={setContent}
            />
            {editingReviewId && (
              <Pressable className="mt-3" onPress={resetForm}>
                <Text className="text-light-200">Cancel editing</Text>
              </Pressable>
            )}
            <Pressable
              className="bg-accent rounded-lg items-center p-3 mt-3"
              onPress={() => void submitReview()}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white font-semibold">
                  {editingReviewId ? "Update review" : "Publish review"}
                </Text>
              )}
            </Pressable>
          </View>
        </>
      ) : showComposer ? (
        <Text className="text-light-200 mb-5">
          Sign in to write a review and rate this movie.
        </Text>
      ) : null}

      {showReviews && (
        <>
          {error && <Text className="text-red-400 mb-4">{error}</Text>}
          {loading && <ActivityIndicator size="small" color="#AB8BFF" />}
          {reviews.map((review) => (
            <View key={review.$id} className="bg-dark-100 rounded-xl p-4 mb-3">
              <View className="flex-row items-start justify-between">
                <View className="flex-1">
                  <Text className="text-white font-bold">
                    {review.userName}
                  </Text>
                  <Text className="text-accent mt-1">
                    {"★".repeat(review.rating)}
                  </Text>
                </View>
                    {user?.$id === review.user_id && (
                  <View className="flex-row gap-x-3">
                    <Pressable onPress={() => startEditing(review)}>
                      <Text className="text-accent">Edit</Text>
                    </Pressable>
                    <Pressable onPress={() => confirmDelete(review.$id)}>
                      <Text className="text-red-400">Delete</Text>
                    </Pressable>
                  </View>
                )}
              </View>
              <Text className="text-light-200 mt-3">{review.content}</Text>
            </View>
          ))}
        </>
      )}
    </View>
  );
}
