
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg">
        Your cart is empty 🛒
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf7f3] py-10 px-6 flex justify-center">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span>🛍️</span> Your Cart
        </h1>

     
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between bg-[#fff9f4] p-4 rounded-lg shadow-sm"
            >
             
              <div className="flex items-center gap-4">
                <img
                  src={item.image || "/images/placeholder.png"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500">₹{item.price}</p>
                </div>
              </div>

           
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    updateQuantity(item._id, Math.max(item.quantity - 1, 1))
                  }
                  className="bg-gray-200 w-7 h-7 rounded-md font-bold hover:bg-gray-300"
                >
                  -
                </button>
                <span className="text-lg font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="bg-gray-200 w-7 h-7 rounded-md font-bold hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-semibold text-slate-800">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

       
        <div className="mt-8 flex justify-between items-center">
          <p className="text-xl font-semibold text-slate-800">
            Total: ₹{totalPrice.toFixed(2)}
          </p>
          <button
            onClick={() => navigate("/checkout")} 
            className="bg-orange-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
