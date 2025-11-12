
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fbf7f3]">
      <h1 className="text-3xl font-bold text-green-700 mb-4">
        ✅ Order Placed Successfully!
      </h1>
      <p className="text-slate-600 mb-6">
        Thank you for your purchase. You’ll receive an email confirmation soon.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition"
      >
        Back to Home
      </button>
    </div>
  );
};

export default Success;
