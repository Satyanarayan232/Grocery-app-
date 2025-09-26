import { useContext, useEffect, useState } from "react";
import { AppContext, useAppContext } from "../../context/AppContext";
import { assets, dummyOrders } from "../../assets/assets";
import toast from "react-hot-toast";

const Orders = () => {
  const boxIcon =
    "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/boxIcon.svg";

  const [orders, setOrders] = useState([]);
  const { axios } = useContext(AppContext);
  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/order/seller");
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="md:p-10 p-4 space-y-4">
      <h2 className="text-lg font-medium">Orders List</h2>
      {orders.length === 0 && (
        <div className="text-center text-gray-500 mt-10 text-lg">No orders found.</div>
      )}
      {orders.map((order, index) => (
        <div
          key={order._id || index}
          className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800"
        >
          <div className="flex gap-5">
            <img
              className="w-12 h-12 object-cover opacity-60"
              src={
                order.items && order.items[0] && order.items[0].product && order.items[0].product.image && order.items[0].product.image[0]
                  ? (order.items[0].product.image[0].startsWith("http")
                      ? order.items[0].product.image[0]
                      : `http://localhost:5000/images/${order.items[0].product.image[0]}`)
                  : boxIcon
              }
              alt="boxIcon"
            />
            <>
              {order.items && order.items.length > 0 ? (
                order.items.map((item, index) => (
                  <div key={item._id || index} className="flex flex-col justify-center">
                    <p className="font-medium">
                      {item.product?.name || "Deleted Product"} {" "}
                      <span
                        className={`text-indigo-500 ${
                          item.quantity < 2 && "hidden"
                        }`}
                      >
                        x {item.quantity}
                      </span>
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-gray-400">No items in this order.</div>
              )}
            </>
          </div>

          <div className="text-sm">
            <p className="font-medium mb-1">
              {order.address?.firstName || "-"} {order.address?.lastName || ""}
            </p>
            <p>
              {order.address?.street || "-"}, {order.address?.city || "-"}, {order.address?.state || "-"},{order.address?.zipcode || "-"}, {order.address?.country || "-"}
            </p>
          </div>

          <p className="font-medium text-base my-auto text-black/70">
            ${order.amount}
          </p>

          <div className="flex flex-col text-sm">
            <p>Method: {order.paymentType}</p>
            <p>Date: {order.orderDate || (order.createdAt ? new Date(order.createdAt).toLocaleString() : "-")}</p>
            <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Orders;
