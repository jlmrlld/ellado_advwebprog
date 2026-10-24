import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import {
  fetchCartItemsByUserId,
  updateCartItem,
  removeFromCart,
} from "../../services/CartService.js";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      setError("");

      const userData = localStorage.getItem("user");

      if (!userData) {
        setError("Please log in first.");
        return;
      }

      const user = JSON.parse(userData);

      console.log("Cart User ID:", user.id);

      const response = await fetchCartItemsByUserId(user.id);

      console.log("Cart response:", response.data);

      setCartItems(response.data);
    } catch (err) {
      console.error("Failed to load cart:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load your cart."
      );
    } finally {
      setLoading(false);
    }
  };

  const increaseQuantity = async (item) => {
    try {
      const response = await updateCartItem(item._id, {
        quantity: item.quantity + 1,
      });

      setCartItems((items) =>
        items.map((cartItem) =>
          cartItem._id === item._id
            ? response.data.cartItem
            : cartItem
        )
      );
    } catch (err) {
      console.error("Failed to increase quantity:", err);
    }
  };

  const decreaseQuantity = async (item) => {
    if (item.quantity <= 1) return;

    try {
      const response = await updateCartItem(item._id, {
        quantity: item.quantity - 1,
      });

      setCartItems((items) =>
        items.map((cartItem) =>
          cartItem._id === item._id
            ? response.data.cartItem
            : cartItem
        )
      );
    } catch (err) {
      console.error("Failed to decrease quantity:", err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeFromCart(id);

      setCartItems((items) =>
        items.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.error("Failed to remove cart item:", err);
    }
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-zinc-500">
          Loading cart...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            Your Shopping Cart
          </p>

          <h1 className="mt-2 text-4xl font-black text-zinc-900">
            Cart
          </h1>
        </div>

        {error && (
          <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        {cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-2xl font-black text-zinc-900">
              Your cart is empty
            </h2>

            <p className="mt-3 text-zinc-500">
              You haven't added any products yet.
            </p>

            <Button
              to="/products"
              className="mt-8 rounded-full bg-[#001F3F] px-8 py-3 text-white"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  {/* Product Image */}
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-zinc-100">
                    {item.product_id?.image_url ? (
                      <img
                        src={item.product_id.image_url}
                        alt={item.product_id?.product_name || "Product"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-center text-xs font-medium text-zinc-400">
                        No Image
                      </span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h2 className="text-xl font-black text-zinc-900">
                      {item.product_id?.product_name}
                    </h2>

                    <p className="mt-1 text-sm text-zinc-500">
                      ₱{item.price.toLocaleString()}
                    </p>

                    {/* Quantity */}
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item)}
                        className="h-9 w-9 rounded-lg bg-zinc-100 font-bold"
                      >
                        −
                      </button>

                      <span className="w-8 text-center font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item)}
                        className="h-9 w-9 rounded-lg bg-zinc-100 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price / Remove */}
                  <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                    <p className="text-xl font-black text-zinc-900">
                      ₱{(item.price * item.quantity).toLocaleString()}
                    </p>

                    <button
                      onClick={() => handleRemove(item._id)}
                      className="text-sm font-bold text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-zinc-900">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-zinc-500">
                  Items
                </span>

                <span className="font-bold text-zinc-900">
                  {cartItems.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="mt-4 flex justify-between border-t border-zinc-100 pt-4">
                <span className="font-bold text-zinc-900">
                  Total
                </span>

                <span className="text-2xl font-black text-zinc-900">
                  ₱{total.toLocaleString()}
                </span>
              </div>

              <Button
                to="/checkout"
                className="mt-6 w-full rounded-2xl bg-[#001F3F] py-4 text-white"
              >
                Proceed to Checkout
              </Button>

              <Button
                to="/products"
                className="mt-3 w-full rounded-2xl border border-zinc-200 bg-white py-4 text-zinc-900"
              >
                Continue Shopping
              </Button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;