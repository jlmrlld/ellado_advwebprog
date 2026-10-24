import { useEffect, useState } from "react";
import Button from "../../components/Button";
import {
  fetchReviews,
  updateReview,
  deleteReview,
} from "../../services/ReviewsService";

const inputClasses =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#001F3F]";

const ManageReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [deleteReviewId, setDeleteReviewId] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetchReviews();
      setReviews(response.data?.data || response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const openEdit = (review) => {
    setEditingReview(review);
    setRating(review.rating || 5);
    setComment(review.review_comment || "");
    setError("");
  };

  const closeEdit = () => {
    setEditingReview(null);
    setRating(5);
    setComment("");
    setError("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      setError("Review comment is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const data = {
        rating: Number(rating),
        review_comment: comment.trim(),
      };

      await updateReview(editingReview._id, data);

      setReviews((prev) =>
        prev.map((review) =>
          review._id === editingReview._id
            ? { ...review, ...data }
            : review
        )
      );

      closeEdit();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update review.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteReviewId) return;

    try {
      setDeleting(true);
      setError("");

      await deleteReview(deleteReviewId);

      setReviews((prev) =>
        prev.filter((review) => review._id !== deleteReviewId)
      );

      setDeleteReviewId(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete review.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <h1 className="mb-6 text-3xl font-black text-zinc-900">
          Manage Reviews
        </h1>

        {error && !editingReview && !deleteReviewId && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          {loading ? (
            <div className="p-10 text-center text-zinc-500">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="p-10 text-center text-zinc-500">
              No reviews found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-zinc-50">
                  <tr>
                    {["Product", "User", "Rating", "Review", "Date", "Actions"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="px-5 py-3 text-xs font-bold uppercase text-zinc-500"
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-100">
                  {reviews.map((review) => (
                    <tr key={review._id}>

                      <td className="px-5 py-4 font-semibold text-zinc-900">
                        {review.product_id?.product_name || "Unknown Product"}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600">
                        {review.user_id?.name ||
                          review.user_id?.email ||
                          "Unknown User"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold">
                          {review.rating}/5
                        </span>
                      </td>

                      <td className="max-w-sm px-5 py-4">
                        <p className="truncate text-sm text-zinc-600">
                          {review.review_comment || "No comment"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-500">
                        {review.review_date
                          ? new Date(review.review_date).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">

                          <Button
                            onClick={() => openEdit(review)}
                            variant="primary"
                            className="rounded-lg px-3 py-2 text-xs font-bold !text-white"
                          >
                            Edit
                          </Button>

                          <Button
                            onClick={() => setDeleteReviewId(review._id)}
                            className="rounded-lg bg-zinc-100 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </Button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Edit Review</h2>

              <button
                onClick={closeEdit}
                className="text-xl text-zinc-400 hover:text-zinc-900"
              >
                ×
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-4">

              <div>
                <label className="text-sm font-semibold">Rating</label>

                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className={inputClasses}
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">Review</label>

                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className={inputClasses}
                  placeholder="Write review..."
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={closeEdit}
                  disabled={saving}
                  className="flex-1 rounded-lg border border-zinc-200 py-2.5 text-sm font-bold"
                >
                  Cancel
                </button>

                <Button
                  type="submit"
                  disabled={saving}
                  variant="primary"
                  className="flex-1 rounded-lg py-2.5 text-sm font-bold"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete Dialog */}
      {deleteReviewId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

            <h2 className="text-center text-xl font-bold text-zinc-900">
              Delete Review?
            </h2>

            <p className="mt-2 text-center text-sm text-zinc-500">
              Are you sure you want to delete this review?
            </p>

            {error && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="mt-6 flex gap-3">

              <Button
                type="button"
                onClick={() => {
                  setDeleteReviewId(null);
                  setError("");
                }}
                disabled={deleting}
                className="flex-1 rounded-lg border border-zinc-200 py-2.5 text-sm font-bold text-zinc-700 hover:bg-zinc-50"
              >
                Cancel
              </Button>

              <Button
                type="button"
                variant="primary"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-bold text-white hover:bg-red-700"
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageReviewsPage;