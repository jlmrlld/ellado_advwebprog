import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button.jsx";
import {
  fetchCartItemsByUserId,
  removeFromCart,
} from "../../services/CartService.js";
import { createOrder } from "../../services/OrdersService.js";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCart = async () => {
      try {
        const userData = localStorage.getItem("user");
        if (!userData) return navigate("/auth/signin");

        const user = JSON.parse(userData);
        const response = await fetchCartItemsByUserId(user.id);

        if (!response.data?.length) return navigate("/cart");

        setCartItems(response.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load checkout.");
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [navigate]);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleConfirmOrder = async (e) => {
    e.preventDefault();

    if (!cartItems.length)
      return setError("Your cart is empty.");

    try {
      setProcessing(true);
      setError("");

      const orderData = {
        items: cartItems.map((item) => ({
          product_id: item.product_id?._id || item.product_id,
          quantity: item.quantity,
          price: item.price,
        })),
        total_amount: total,
      };

      const response = await createOrder(orderData);
      console.log("Order created:", response.data);

      await Promise.all(
        cartItems.map((item) => removeFromCart(item._id))
      );

      navigate("/orders");
    } catch (err) {
      console.error("Failed to create order:", err);
      setError(
        err.response?.data?.message ||
          "Failed to confirm order. Please try again."
      );
    } finally {
      setProcessing(false);
    }
  };

  if (loading)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-zinc-500">Loading checkout...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            Checkout
          </p>
          <h1 className="mt-2 text-4xl font-black text-zinc-900">
            Confirm Your Order
          </h1>
          <p className="mt-2 text-zinc-500">
            Review your order.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleConfirmOrder}>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">

              {/* Products */}
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black text-zinc-900">
                  Order Items
                </h2>

                <div className="mt-6 space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 border-b border-zinc-100 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-center text-[10px] font-medium text-zinc-400">
                        No Image Available
                      </span>

                      <div className="flex-1">
                        <h3 className="font-bold text-zinc-900">
                          {item.product_id?.product_name}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                          ₱{item.price.toLocaleString()} × {item.quantity}
                        </p>
                      </div>

                      <p className="font-black text-zinc-900">
                        ₱{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-zinc-900">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-zinc-500">Items</span>
                <span className="font-bold text-zinc-900">
                  {totalItems}
                </span>
              </div>

              <div className="mt-4 flex justify-between border-t border-zinc-100 pt-4">
                <span className="font-bold text-zinc-900">Total</span>
                <span className="text-2xl font-black text-zinc-900">
                  ₱{total.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="mt-6 w-full rounded-2xl bg-[#001F3F] py-4 text-sm font-bold uppercase tracking-widest text-white hover:bg-[#00335F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {processing ? "Confirming Order..." : "Confirm Order"}
              </button>

              <Button
                to="/cart"
                className="mt-3 w-full rounded-2xl border border-zinc-200 bg-white py-4 text-zinc-900"
              >
                Back to Cart
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;