import  { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

const Home = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const { addToCart } = useCart();

 
  const fetchMenu = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/menu");
      if (!res.ok) throw new Error("Failed to load menu");
      const data = await res.json();
      setMenu(data);
    } catch (err) {
      console.error("Error fetching menu:", err);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div className="min-h-screen bg-[#fbf7f3] py-10">
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
        🍽️ Flavor Feista Menu
      </h1>

      <div className="flex flex-wrap justify-center gap-6 px-6">
        {menu.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow-lg rounded-xl p-4 w-72 hover:shadow-2xl transition-all"
          >
      
            {item.image && (
              <img
                src={`http://localhost:3000${item.image}`}
                alt={item.name}
                className="rounded-lg w-full h-44 object-cover mb-3"
              />
            )}

        
            <h2 className="text-lg font-semibold text-slate-800">
              {item.name}
            </h2>
            <p className="text-sm text-slate-600 mb-2">{item.description}</p>
            <p className="font-bold text-amber-600 mb-4">${item.price}</p>

          <button
  onClick={() => addToCart({ ...item, quantity: 1 })}
  className="bg-orange-500 text-white w-full py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors"
>
  Add to Cart
</button>  
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
