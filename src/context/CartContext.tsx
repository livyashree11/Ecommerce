import React, { createContext, useContext, useEffect, useState } from "react";

interface CartItem {
  _id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  totalPrice: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  fetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

 
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);


  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);


  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/cart");
      const data = await res.json();
      setCart(data);
    } catch (error) {
      console.error(" Error fetching cart:", error);
    }
  };

  const addToCart = async (item: CartItem) => {
    try {
      await fetch("http://localhost:3000/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      await fetchCart();
      console.log("✅ Item added to cart:", item.name);
    } catch (error) {
      console.error(" Error adding to cart:", error);
    }
  };


  const removeFromCart = async (id: string) => {
    try {
      await fetch(`http://localhost:3000/api/cart/${id}`, { method: "DELETE" });
      await fetchCart();
    } catch (error) {
      console.error(" Error removing item:", error);
    }
  };

  
  const updateQuantity = async (id: string, quantity: number) => {
    try {
      await fetch(`http://localhost:3000/api/cart/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      await fetchCart();
    } catch (error) {
      console.error(" Error updating quantity:", error);
    }
  };


  const clearCart = async () => {
    try {
      await fetch("http://localhost:3000/api/cart/clear", { method: "DELETE" });
      setCart([]);
      console.log("🧹 Cart cleared after checkout");
    } catch (error) {
      console.error(" Error clearing cart:", error);
    }
  };

 
  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};


export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
