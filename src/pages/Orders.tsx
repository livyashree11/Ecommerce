import  { useEffect, useState } from "react";

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface Order {
  _id: string;
  name: string;
  email: string;
  items: OrderItem[];
  totalAmount: number;
  createdAt: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("❌ Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <p className="text-center text-slate-600 mt-10">Loading your orders...</p>;
  }

  if (orders.length === 0) {
    return <p className="text-center text-slate-600 mt-10">You have no orders yet.</p>;
  }

  return (
    <div className="min-h-screen bg-[#fbf7f3] p-10">
      <h1 className="text-3xl font-bold mb-6 text-slate-800 text-center">🧾 Your Orders</h1>

      <div className="max-w-5xl mx-auto grid gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-md border p-6 hover:shadow-lg transition"
          >
            
            <div className="flex justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  {order.name} ({order.email})
                </h2>
                <p className="text-sm text-slate-500">
                  Placed on: {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            
            <div className="divide-y">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between py-2 items-center">
                  <div className="flex items-center gap-3">
                    {item.image && (
                      <img
                        src={`http://localhost:3000${item.image}`}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="text-slate-600">
                    {item.quantity} × ₹{item.price}
                  </span>
                </div>
              ))}
            </div>

          
            <div className="flex justify-between mt-4 font-semibold text-lg text-slate-800">
              <span>Total:</span>
              <span>₹{order.totalAmount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
