import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import { fetchMyOrders } from "../../services/OrdersService.js";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetchMyOrders();

      const userData = localStorage.getItem("user");

      if (!userData) {
        setError("Please sign in to view your orders.");
        return;
      }

      const parsedUser = JSON.parse(userData);
      const loggedInUser = parsedUser.user || parsedUser;

      const userOrders = response.data.filter(
        (order) =>
          order.user_id?._id === loggedInUser.id ||
          order.user_id?._id === loggedInUser._id ||
          order.user_id === loggedInUser.id ||
          order.user_id === loggedInUser._id
      );

      setOrders(userOrders);
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-50 text-yellow-700";

      case "Processing":
        return "bg-blue-50 text-blue-700";

      case "Shipped":
        return "bg-purple-50 text-purple-700";

      case "Ready for Claiming":
        return "bg-green-50 text-green-700";

      case "Delivered":
        return "bg-green-50 text-green-700";

      case "Cancelled":
        return "bg-red-50 text-red-600";

      default:
        return "bg-zinc-100 text-zinc-700";
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            Account
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-zinc-900">
            My Orders
          </h1>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl bg-red-50 px-5 py-4 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-white shadow-sm">
            <p className="text-sm font-semibold text-zinc-500">
              Loading your orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl bg-white px-6 text-center shadow-sm">
            <h2 className="mt-6 text-2xl font-black text-zinc-900">
              No Orders Yet
            </h2>

            <p className="mt-2 max-w-md text-sm text-zinc-500">
              You don't have any orders yet. Browse our products and place
              your first order.
            </p>

            <Button
              to="/products"
              className="mt-8 rounded-full bg-[#001F3F] px-8 py-3 text-white"
            >
              Browse Products
            </Button>
          </div>
        ) : (
          /* Orders */
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm"
              >

                {/* Order Header */}
                <div className="border-b border-zinc-100 bg-zinc-50 px-6 py-5 sm:px-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                        Order ID
                      </p>

                      <p className="mt-1 font-mono text-sm font-bold text-zinc-900">
                        #{order._id.slice(-8).toUpperCase()}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {formatDate(order.order_date)}
                      </p>
                    </div>

                    {/* Order Status */}
                    <span
                      className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-bold ${
                        getStatusClass(order.order_status)
                      }`}
                    >
                      {order.order_status}
                    </span>

                  </div>
                </div>

                {/* Items */}
                <div className="px-6 py-6 sm:px-8">
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                    Order Items
                  </h3>

                  <div className="space-y-4">

                    {order.items?.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-zinc-50 p-4"
                      >

                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold text-zinc-900">
                            {item.product_id?.product_name || "Product"}
                          </p>

                          <p className="mt-1 text-xs text-zinc-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-bold text-zinc-900">
                            {formatCurrency(
                              item.price * item.quantity
                            )}
                          </p>

                          <p className="text-xs text-zinc-400">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>

                      </div>
                    ))}

                  </div>

                  {/* Order Details */}
                  <div className="mt-6 flex justify-end border-t border-zinc-100 pt-6">
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                        Total Amount
                      </p>

                      <p className="mt-1 text-2xl font-black text-[#001F3F]">
                        {formatCurrency(order.total_amount)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;