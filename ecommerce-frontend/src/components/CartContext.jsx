import { createContext, useState, useContext } from 'react';
import axios from 'axios';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

  const addToCart = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("Please login first!");

    try {
        // 1. Sift nichen l /api/cart/add (Match m3a api.php dyalk)
        await axios.post('http://127.0.0.1:8000/api/cart/add', 
            { product_id: product.id, quantity: 1 },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        // 2. Update React State bach t-ban l-icon
        setCart((prevCart) => [...prevCart, product]);
        alert("Produit t-zad l-panier!");
    } catch (err) {
        console.error("Cart Error:", err.response?.data);
        alert(err.response?.data?.message || "Mouchkil f zid l-produit");
    }
};

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
        // Hna tqder t-zid axios.delete mn ba3d bach t-ms7o 7ta mn DB
    };

    return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, setCart }}> 
        {children}
    </CartContext.Provider>
);
}

export const useCart = () => useContext(CartContext);