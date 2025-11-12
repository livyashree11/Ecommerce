
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
     
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold text-amber-800 cursor-pointer"
        >
          Flavor Feista
        </div>

        <div className="flex items-center gap-6">
          {token && (
            <>
              <Link
                to="/"
                className="text-slate-700 font-medium hover:text-amber-700"
              >
                Home
              </Link>
              <Link
                to="/orders"
                className="text-slate-700 font-medium hover:text-amber-700"
              >
                Orders
              </Link>

             
              {role === "Admin" && (
                <Link
                  to="/admin/menu"
                  className="text-slate-700 font-medium hover:text-amber-700"
                >
                  Admin
                </Link>
              )}

      
              <button
                aria-label="Cart"
                className="relative p-2 rounded-md hover:bg-slate-100"
                onClick={() => navigate("/cart")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-slate-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 7M7 13l-2 5h14"
                  />
                </svg>

              
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                    {cartCount}
                  </span>
                )}
              </button>

           
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-red-500 text-red-600 rounded-md font-semibold hover:bg-red-50"
              >
                Logout
              </button>
            </>
          )}

     
          {!token && (
            <>
              <Link
                to="/login"
                className="text-slate-700 font-medium hover:text-amber-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-slate-700 font-medium hover:text-amber-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
