import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button.jsx";
import { addToCart } from "../../services/CartService.js";
import { fetchProductById } from "../../services/ProductService.js";
import {
  fetchReviewsByProduct,
  createReview,
} from "../../services/ReviewsService.js";

function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  const [isAdmin, setIsAdmin] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetchProductById(id);

        console.log("Product response:", response.data);

        setProduct(response.data);
      } catch (err) {
        console.error("Failed to fetch product:", err);

        setError(
          err.response?.data.message || "Failed to load product."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        setReviewLoading(true);
        setReviewError("");

        const response = await fetchReviewsByProduct(id);

        console.log("Reviews response:", response.data);

        setReviews(response.data);
      } catch (err) {
        console.error("Failed to fetch reviews", err);

        setReviewError(
          err.response?.data?.message || "Failed to load reviews"
        );
      } finally {
        setReviewLoading(false);
      }
    };
    if (id) {
      loadReviews();
    }
  }, [id]);

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      try {
        const user = JSON.parse(userData);
        const loggedInUser = user.user || user;

        setIsAdmin(loggedInUser.role === "Admin");
      } catch (error) {
        console.error("Failed to read user:", error);
        setIsAdmin(false);
      }
    }
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="text-zinc-500"> Loading product... </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-black text-zinc-900">
            Product not found
          </h1>
          <Button
            to="/products"
            className="rounded-full bg-[#001F3F] px-8 py-3 text-white"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    try {
      setAdding(true);
      setMessage("");
      setError("");

      // Check product availability
      if (product.availability_status === "Unavailable") {
        setError(
          "This product is currently unavailable."
        );
        return;
      }

      // Check stock
      if (product.stock <= 0) {
        setError(
          "This product is out of stock."
        );
        return;
      }

      if (quantity > product.stock) {
        setError(`Only ${product.stock} item(s) available.`);
        return;
      }

      const userData = localStorage.getItem("user");

      if (!userData) {
        setError("Please log in first.");
        return;
      }

      const user = JSON.parse(userData);

      console.log("Logged in user:", user);
      console.log("Product:", product);

      // Get the user's ID
      const userId = user.id || user._id || user.user?._id;

      if (!userId) {
        setError("User ID not found. Please log in again.");
        return;
      }

      const cartData = {
        user_id: userId,
        product_id: product._id,
        price: product.price,
        quantity: quantity,
      };

      console.log("Cart Data:", cartData);

      const response = await addToCart(cartData);

      console.log("Add to cart response:", response.data);

      setMessage("Product added to cart!");
    } catch (err) {
      console.error("Add to cart error:", err);

      console.error("Backend response:", err.response?.data);

      setError(
        err.response?.data?.message ||
          "Failed to add product to cart. Please try again."
      );
    } finally {
      setAdding(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    try {
      setReviewSubmitting(true);
      setReviewMessage("");
      setReviewError("");

      const userData = localStorage.getItem("user");

      if (!userData) {
        setReviewError("Please log in first");
        return;
      }

      const user = JSON.parse(userData);

      const userId = user.id || user._id || user.user?._id;

      if (!userId) {
        setReviewError("User ID not found. Please log in again.");
        return;
      }

      if (!reviewComment.trim()) {
        setReviewError("Please write a review");
        return;
      }

      const reviewData = {
        product_id: product._id,
        user_id: userId,
        rating: rating,
        review_comment: reviewComment.trim(),
      };

      console.log("Review data:", reviewData);

      const response = await createReview(reviewData);

      console.log("Create review response:", response.data);

      setReviewMessage("Review submitted successfully!");
      setReviewComment("");
      setRating(5);

      const reviewsResponse = await fetchReviewsByProduct(id);
      setReviews(reviewsResponse.data);
    } catch (err) {
      console.error("Create review error:", err);
      console.error("Backend response:", err.response?.data);

      setReviewError(
        err.response?.data?.message ||
          "Failed to submit review. Please try again."
      );
    } finally {
      setReviewSubmitting(false);
    }
  }

  return (
    <div className="flex w-full flex-col bg-white font-sans antialiased">
      {/* Header Section */}
      <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <Button
              to="/products"
              className="rounded-full bg-[#001F3F] px-8 py-3 text-white shadow-lg"
            >
              ← Back to Shop
            </Button>
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            {product.category_id?.category_name}
          </p>

          <h1 className="text-4xl font-black leading-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            {product.product_name}
          </h1>

          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-black text-zinc-900">
              ₱{product.price.toLocaleString()}
            </span>

            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                product.availability_status === "Available" &&
                product.stock > 0
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {product.availability_status === "Unavailable"
                ? "Unavailable"
                : product.stock <= 0
                  ? "Out of Stock"
                  : `${product.stock} in stock`}
            </span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-zinc-50/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-start">
          {/* Image */}
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] bg-zinc-100 shadow-2xl shadow-zinc-200">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.product_name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-sm font-medium text-zinc-400">
                  No Image Available
                </span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-zinc-400">
              Product Description
            </h2>

            <div className="space-y-6">
                <p
                  className="text-lg font-medium leading-relaxed text-zinc-600"
                >
                  {product.product_description}
                </p>
            </div>

            {/* Action Area */}
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <div className="flex items-center justify-center rounded-2xl border-2 border-zinc-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={adding || quantity <= 1}
                  className="px-5 py-4 text-xl font-bold text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>

                <span className="min-w-[45px] text-center font-bold text-zinc-900">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={adding || quantity >= product.stock}
                  className="px-5 py-4 text-xl font-bold text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>

              {!isAdmin && (
                <Button
                  variant="primary"
                  onClick={handleAddToCart}
                  disabled={
                    adding ||
                    product.availability_status === "Unavailable" ||
                    product.stock <= 0
                  }
                  className="flex-1 rounded-2xl !bg-zinc-900 py-4 font-bold text-white shadow-xl transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {product.availability_status === "Unavailable"
                    ? "Unavailable"
                    : product.stock <= 0
                      ? "Out of Stock"
                      : adding
                        ? "Adding..."
                        : "Add to Cart"}
                </Button>
              )}

              {!isAdmin && (
                <Button
                  to="/products"
                  className="flex-1 rounded-2xl border-2 border-zinc-100 !bg-white py-4 text-center font-bold text-zinc-900 transition-all hover:bg-zinc-50"
                >
                  Keep Shopping
                </Button>
              )}
            </div>

            {/* Success Message */}
            {message && (
              <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700">
                {message}
              </p>
            )}

            {/* Error Message */}
            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">
                {error}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
              Customer Feedback
            </p>

            <h2 className="mt-2 text-3xl font-black text-zinc-900">
              Reviews
            </h2>

            <p className="mt-2 text-zinc-500">
              See what other customers think about this product.
            </p>
          </div>

          {/* Create Review */}
          {!isAdmin && (
            <div className="mb-12 rounded-3xl bg-zinc-50 p-6 sm:p-8">
              <h3 className="mb-6 text-xl font-black text-zinc-900">
                Write a Review
              </h3>

              <form onSubmit={handleSubmitReview}>

                {/* Rating */}
                <div className="mb-6">
                  <label className="mb-3 block text-sm font-bold text-zinc-700">
                    Rating
                  </label>

                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-zinc-400"
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                  </select>
                </div>

                {/* Comment */}
                <div className="mb-6">
                  <label
                    htmlFor="reviewComment"
                    className="mb-3 block text-sm font-bold text-zinc-700"
                  >
                    Your Review
                  </label>

                  <textarea
                    id="reviewComment"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with this product..."
                    rows="4"
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={reviewSubmitting}
                  className="rounded-2xl !bg-zinc-900 px-8 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {reviewSubmitting ? "Submitting..." : "Submit Review"}
                </Button>

                {reviewMessage && (
                  <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                    {reviewMessage}
                  </p>
                )}

                {reviewError && (
                  <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                    {reviewError}
                  </p>
                )}
              </form>
            </div>
          )}

          {/* Existing Reviews */}
          <div>
            <h3 className="mb-6 text-xl font-black text-zinc-900">
              Customer Reviews
            </h3>

            {reviewLoading ? (
              <p className="text-zinc-500">
                Loading reviews...
              </p>
            ) : reviews.length === 0 ? (
              <div className="rounded-2xl bg-zinc-50 p-8 text-center">
                <p className="font-semibold text-zinc-500">
                  No reviews yet.
                </p>

                <p className="mt-1 text-sm text-zinc-400">
                  Be the first to review this product!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm"
                  >
                    {/* User + Rating */}
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <div>
                        <p className="font-bold text-zinc-900">
                          {review.user_id?.first_name ||
                            review.user_id?.name ||
                            "Customer"}
                        </p>

                        <div className="mt-1 flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={
                                star <= review.rating
                                  ? "text-[#FF9D00]"
                                  : "text-zinc-300"
                              }
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>

                      <span className="text-xs text-zinc-400">
                        {review.review_date
                          ? new Date(
                              review.review_date
                            ).toLocaleDateString()
                          : ""}
                      </span>
                    </div>

                    {/* Comment */}
                    <p className="mt-4 leading-relaxed text-zinc-600">
                      {review.review_comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;