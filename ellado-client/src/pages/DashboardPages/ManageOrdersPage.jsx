import { useEffect, useState } from "react";
import Button from "../../components/Button";
import {
  fetchOrders,
  fetchMyOrders,
  updateOrder,
} from "../../services/OrdersService";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const loggedInUser = user?.user || user;

  const isAdmin = loggedInUser?.role === "Admin";

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = isAdmin
        ? await fetchOrders()
        : await fetchMyOrders();

      setOrders(response.data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load orders."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmOrder = async (order) => {
    try {
      const response = await updateOrder(order._id, {
        order_status: "Processing",
      });

      setOrders((prev) =>
        prev.map((item) =>
          item._id === order._id
            ? response.data.order
            : item
        )
      );

      if (selectedOrder?._id === order._id) {
        setSelectedOrder(response.data.order);
      }
    } catch (err) {
      console.error("Failed to confirm order:", err);

      setError(
        err.response?.data?.message ||
          "Failed to confirm order."
      );
    }
  };

  const handleReadyForClaiming = async (order) => {
    try {
      const response = await updateOrder(order._id, {
        order_status: "Ready for Claiming",
      });

      setOrders((prev) =>
        prev.map((item) =>
          item._id === order._id
            ? response.data.order
            : item
        )
      );

      if (selectedOrder?._id === order._id) {
        setSelectedOrder(response.data.order);
      }
    } catch (err) {
      console.error(
        "Failed to update order status:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to update order status."
      );
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-50 text-yellow-700";

      case "Processing":
        return "bg-blue-50 text-blue-700";

      case "Ready for Claiming":
        return "bg-green-50 text-green-700";

      case "Claimed":
        return "bg-purple-50 text-purple-700";

      case "Cancelled":
        return "bg-red-50 text-red-600";

      default:
        return "bg-zinc-100 text-zinc-600";
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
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
    <div className="min-h-screen bg-zinc-50 px-6 py-12 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <h1 className="mt-2 text-4xl font-black tracking-tight text-zinc-900">
            {isAdmin ? "Manage Orders" : "My Orders"}
          </h1>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-white shadow-sm">
            <p className="text-zinc-500">
              Loading orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-white shadow-sm">
            <div className="text-center">
              <h2 className="text-xl font-bold text-zinc-800">
                No orders found
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                {isAdmin
                  ? "There are no orders yet."
                  : "You haven't placed any orders yet."}
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="border-b border-zinc-200 bg-zinc-50">
                  <tr>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Order
                    </th>

                    {isAdmin && (
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">
                        Customer
                      </th>
                    )}

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Date
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Total
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-100">

                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-zinc-50"
                    >

                      {/* Order */}
                      <td className="px-6 py-5">
                        <p className="font-bold text-zinc-900">
                          #{order._id.slice(-6).toUpperCase()}
                        </p>

                        <p className="mt-1 text-xs text-zinc-400">
                          {order.items?.length || 0} item(s)
                        </p>
                      </td>

                      {/* Customer */}
                      {isAdmin && (
                        <td className="px-6 py-5">
                          <p className="font-semibold text-zinc-900">
                            {order.user_id?.name ||
                              "Unknown User"}
                          </p>

                          <p className="mt-1 text-xs text-zinc-400">
                            {order.user_id?.email || "—"}
                          </p>
                        </td>
                      )}

                      {/* Date */}
                      <td className="px-6 py-5 text-sm text-zinc-600">
                        {formatDate(order.order_date)}
                      </td>

                      {/* Total */}
                      <td className="px-6 py-5">
                        <p className="font-bold text-zinc-900">
                          {formatCurrency(
                            order.total_amount
                          )}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${getStatusClass(
                            order.order_status
                          )}`}
                        >
                          {order.order_status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">

                          {/* View */}
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() =>
                              setSelectedOrder(order)
                            }
                            className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-bold text-zinc-700 transition hover:bg-zinc-100"
                          >
                            View
                          </Button>

                          {/* Confirm Order */}
                          {isAdmin &&
                            order.order_status ===
                              "Pending" && (
                              <Button
                                type="button"
                                variant="primary"
                                onClick={() =>
                                  handleConfirmOrder(order)
                                }
                                className="rounded-lg bg-[#001F3F] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#00345f]"
                              >
                                Confirm Order
                              </Button>
                            )}

                          {/* Ready for Claiming */}
                          {isAdmin &&
                            order.order_status ===
                              "Processing" && (
                              <Button
                                type="button"
                                variant="primary"
                                onClick={() =>
                                  handleReadyForClaiming(order)
                                }
                                className="rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-green-700"
                              >
                                Ready for Claiming
                              </Button>
                            )}

                        </div>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>

            </div>
          </div>
        )}

      </div>

      {/* VIEW ORDER MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

            {/* Header */}
            <div className="mb-6 flex items-start justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
                  Order Information
                </p>

                <h2 className="mt-1 text-2xl font-black text-zinc-900">
                  Order #
                  {selectedOrder._id
                    .slice(-6)
                    .toUpperCase()}
                </h2>
              </div>
            </div>

            {/* Customer */}
            {isAdmin && (
              <div className="mb-6 rounded-2xl bg-zinc-50 p-5">

                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Customer
                </p>

                <p className="mt-2 font-bold text-zinc-900">
                  {selectedOrder.user_id?.name ||
                    "Unknown User"}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {selectedOrder.user_id?.email || "—"}
                </p>

              </div>
            )}

            {/* Order Details */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-zinc-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Order Date
                </p>

                <p className="mt-2 font-semibold text-zinc-900">
                  {formatDate(selectedOrder.order_date)}
                </p>
              </div>

              <div className="rounded-2xl bg-zinc-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Order Status
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-bold ${getStatusClass(
                    selectedOrder.order_status
                  )}`}
                >
                  {selectedOrder.order_status}
                </span>
              </div>

            </div>

            {/* Items */}
            <div className="mt-6">

              <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-zinc-400">
                Order Items
              </h3>

              <div className="space-y-3">

                {selectedOrder.items?.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-white p-4"
                    >

                      <div>
                        <p className="font-bold text-zinc-900">
                          {item.product_id?.product_name || "Product"}
                        </p>

                        <p className="mt-1 text-sm text-zinc-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-bold text-zinc-900">
                        {formatCurrency(
                          item.price * item.quantity
                        )}
                      </p>

                    </div>
                  )
                )}

              </div>

            </div>

            {/* Total */}
            <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-6">

              <p className="text-lg font-bold text-zinc-700">
                Total
              </p>

              <p className="text-2xl font-black text-[#001F3F]">
                {formatCurrency(
                  selectedOrder.total_amount
                )}
              </p>

            </div>

            {/* Modal Actions */}
            {isAdmin && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                {selectedOrder.order_status ===
                  "Pending" && (
                  <button
                    onClick={() =>
                      handleConfirmOrder(selectedOrder)
                    }
                    className="flex-1 rounded-xl bg-[#001F3F] py-3 text-sm font-bold text-white transition hover:bg-[#00345f]"
                  >
                    Confirm Order
                  </button>
                )}

                {selectedOrder.order_status ===
                  "Processing" && (
                  <button
                    onClick={() =>
                      handleReadyForClaiming(
                        selectedOrder
                      )
                    }
                    className="flex-1 rounded-xl bg-green-600 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                  >
                    Mark as Ready for Claiming
                  </button>
                )}

                <button
                  onClick={() =>
                    setSelectedOrder(null)
                  }
                  className="flex-1 rounded-xl border border-zinc-200 py-3 text-sm font-bold text-zinc-700 transition hover:bg-zinc-50"
                >
                  Close
                </button>

              </div>
            )}

            {!isAdmin && (
              <button
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="mt-6 w-full rounded-xl bg-[#001F3F] py-3 text-sm font-bold text-white"
              >
                Close
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default OrdersPage;