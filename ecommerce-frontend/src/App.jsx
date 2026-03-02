import { useEffect, useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2' 
import Login from './components/Login'
import Register from './components/Register'
import { useCart } from './components/CartContext'

function App() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([]) // Zidna hada bach n-stokiw l-orders
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)
  const [showRegister, setShowRegister] = useState(false)
  const [view, setView] = useState('shop') 
  const { cart, addToCart, removeFromCart, setCart } = useCart();
  
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 1. Fetch Data (Products & Orders)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/products');
        setProducts(res.data);

        // Ila kan admin, jib lih l-mabi3at (Orders)
        if (user?.is_admin === 1) {
          const ordRes = await axios.get('http://127.0.0.1:8000/api/orders', {
            headers: { Authorization: `Bearer ${token}` }
            
          });
          console.log("Orders from API:", ordRes.data);
          setOrders(ordRes.data);
        }
      } catch (err) { console.error("Error fetching data:", err); }
    };
    if (token) fetchData();
  }, [view, token, user]);

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Wach taya9?',
      text: "Ma-ghadich t-9der t-rejje3 had l-produit!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Ayh, msa7!',
      cancelButtonText: 'La, khallih'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://127.0.0.1:8000/api/products/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setProducts(products.filter(p => p.id !== id));
          Swal.fire('T-msa7!', 'L-produit mcha.', 'success');
        } catch (err) {
          Swal.fire('Error!', 'Mouchkil f l-msi7.', 'error');
        }
      }
    })
  };

 const handleCheckout = async () => {
  try {
    // Sift l-cart kamel f l-body dyal l-request
    await axios.post('http://127.0.0.1:8000/api/checkout', 
      { 
        address: "Morocco",
        items: cart // Hna fine siftna s-sel3a l-Laravel
      }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );
    Swal.fire('Mebrouk!', 'La commande dyalk ghadi t-wslek 9rib! 🚀', 'success');
    setCart([]); setView('shop');
  } catch (err) { 
    const errorMsg = err.response?.data?.message || 'Checkout failed.';
    Swal.fire('Oups!', errorMsg, 'error'); 
  }
};
  // --- NEW COMPONENT: ORDERS DASHBOARD ---
 // --- COMPONENT: ADMIN ORDERS DASHBOARD ---
  const OrdersDashboard = () => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [loadingDetails, setLoadingDetails] = useState(false);

    const fetchOrderDetails = async (orderId) => {
      setLoadingDetails(true);
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSelectedOrder(res.data);
      } catch (err) {
        Swal.fire('Error', 'Ma-9dernach n-jibu l-details', 'error');
      } finally {
        setLoadingDetails(false);
      }
    };

    return (
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
        <h2 className="text-3xl font-black mb-8 text-gray-800">Customer Orders 📦</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 font-bold text-gray-400">Customer</th>
                <th className="py-4 font-bold text-gray-400">Total Price</th>
                <th className="py-4 font-bold text-gray-400">Date</th>
                <th className="py-4 font-bold text-gray-400">Details</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="py-4 font-bold text-gray-700">{order.user?.name || 'Guest'}</td>
                  <td className="py-4 font-black text-blue-600">{order.total_amount} DH</td>
                  <td className="py-4 text-gray-500 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-4">
                    <button 
                      onClick={() => fetchOrderDetails(order.id)}
                      className="bg-gray-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 transition"
                    >
                      View Items 🔍
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && <p className="text-center py-10 text-gray-400">No orders found yet.</p>}
        </div>

        {/* --- MODAL DIAL DETAILS --- */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-300">
              <button 
                onClick={() => setSelectedOrder(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-black text-xl"
              >✕</button>
              
              <h3 className="text-2xl font-black mb-2">Order Details</h3>
              <p className="text-gray-400 text-sm mb-6 font-medium">Order ID: #{selectedOrder.id}</p>
              
              <div className="space-y-4 mb-8">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="bg-blue-50 text-blue-600 h-8 w-8 flex items-center justify-center rounded-lg font-bold text-xs">
                        {item.quantity}x
                      </span>
                      <span className="font-bold text-gray-700">{item.product?.name || 'Product'}</span>
                    </div>
                    <span className="font-black text-gray-900">{item.price} DH</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 p-4 rounded-2xl mb-6">
                <p className="text-xs text-gray-400 uppercase font-black mb-1">Shipping Address</p>
                <p className="text-gray-700 font-bold">{selectedOrder.address || 'Morocco'}</p>
              </div>

              <div className="flex justify-between items-center pt-4 border-t-2 border-dashed border-gray-100">
                <span className="text-lg font-bold">Total Amount</span>
                <span className="text-2xl font-black text-blue-600">{selectedOrder.total_amount} DH</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

 const AdminPanel = () => {
    const [formData, setFormData] = useState({ name: '', price: '', stock: '', description: '', image: null });

    const handleSubmit = async (e) => {
      e.preventDefault();

      // --- DEBUG START ---
      console.log("--- DEBUG ADMIN CHECK ---");
      console.log("User from State:", user); 
      console.log("Token from State:", token);
      console.log("LocalStorage User:", localStorage.getItem('user'));
      // --- DEBUG END ---

      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      
      try {
        await axios.post('http://127.0.0.1:8000/api/products', data, {
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data', 'Accept': 'application/json' }
        });
        Swal.fire('Nadi!', 'Produit t-zad b naja7 ✅', 'success');
        setView('shop');
      } catch (err) {
        console.error("API Error Response:", err.response?.data); // Zid hadi bach t-chouf chnu gal Laravel
        Swal.fire('Error!', 'Check admin permissions.', 'error');
      }
    };
    // ... rest of the component

    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-[2.5rem] shadow-2xl mt-10 border border-gray-100">
        <h2 className="text-2xl font-black mb-6 text-center text-gray-800">New Product 📦</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Name" className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-400" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Price" className="w-full p-4 bg-gray-50 rounded-2xl border-none" onChange={(e) => setFormData({...formData, price: e.target.value})} required />
            <input type="number" placeholder="Stock" className="w-full p-4 bg-gray-50 rounded-2xl border-none" onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
          </div>
          <textarea placeholder="Description" className="w-full p-4 bg-gray-50 rounded-2xl h-24 border-none" onChange={(e) => setFormData({...formData, description: e.target.value})} />
          <input type="file" className="w-full text-sm text-gray-500" onChange={(e) => setFormData({...formData, image: e.target.files[0]})} required />
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">Publish Product</button>
        </form>
      </div>
    );
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          {showRegister ? <Register setShowRegister={setShowRegister} /> : <Login />}
          <button onClick={() => setShowRegister(!showRegister)} className="w-full mt-4 text-blue-600 font-bold underline">
            {showRegister ? "Go to Login" : "Create Account"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 h-20 flex items-center px-6 justify-between">
        <div className="text-2xl font-black text-blue-600 cursor-pointer flex items-center" onClick={() => setView('shop')}>
          E-COMA <span className="text-xs ml-1 bg-blue-50 px-2 py-1 rounded-lg">🇲🇦</span>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-10">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-gray-100 border-none rounded-2xl py-2 px-5 focus:ring-2 focus:ring-blue-400 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-6">
          {user?.is_admin === 1 && (
            <div className="flex gap-2">
               <button onClick={() => setView('admin')} className="bg-amber-100 text-amber-700 px-3 py-2 rounded-xl font-bold text-xs hover:bg-amber-200 transition">Add Product ⚙️</button>
               <button onClick={() => setView('orders')} className="bg-blue-100 text-blue-700 px-3 py-2 rounded-xl font-bold text-xs hover:bg-blue-200 transition">Orders 🚚</button>
            </div>
          )}
          <div className="relative cursor-pointer group" onClick={() => setView('cart')}>
            <span className="text-2xl group-hover:scale-110 inline-block transition">🛒</span>
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold border-2 border-white">{cart.length}</span>
          </div>
          <button onClick={() => {localStorage.clear(); window.location.reload();}} className="text-sm font-bold text-red-400 hover:text-red-600">Logout</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {view === 'shop' && (
          <>
            <div className="mb-10">
               <h2 className="text-3xl font-black text-gray-800">Explore Products</h2>
               <p className="text-gray-400">Find the best deals in Morocco 🇲🇦</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <div key={p.id} className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-50 relative group overflow-hidden hover:shadow-xl transition-all duration-500">
                    <div className="relative">
                      <img src={p.image.startsWith('http') ? p.image : `http://127.0.0.1:8000/storage/${p.image}`} className="w-full h-56 object-cover rounded-2xl mb-4 group-hover:scale-105 transition duration-500" onError={(e) => e.target.src='https://via.placeholder.com/400'} />
                      {user?.is_admin === 1 && (
                        <button onClick={() => handleDelete(p.id)} className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-red-500 p-2 rounded-xl opacity-0 group-hover:opacity-100 transition shadow-sm">🗑️</button>
                      )}
                    </div>
                    <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                    <p className="text-gray-400 text-xs mb-4 line-clamp-1">{p.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-600 font-black text-xl">{p.price} <span className="text-xs">DH</span></span>
                      <button onClick={() => addToCart(p)} className="bg-gray-900 text-white h-12 w-12 rounded-2xl font-bold hover:bg-blue-600 transition shadow-lg shadow-gray-200">+</button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <p className="text-gray-300 text-5xl mb-4">🔍</p>
                  <p className="text-gray-400 text-xl font-medium">No products found for "{searchTerm}"</p>
                </div>
              )}
            </div>
          </>
        )}

        {view === 'cart' && (
          <div className="max-w-xl mx-auto bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-50">
            <h2 className="text-3xl font-black mb-8">Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-400">Your basket is empty.</p>
                <button onClick={() => setView('shop')} className="mt-4 text-blue-600 font-bold underline">Go Shopping</button>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between items-center group">
                    <div className="flex items-center space-x-4">
                      <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-gray-800">{item.name}</p>
                        <p className="text-blue-600 font-bold text-sm">{item.price} DH</p>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 font-bold transition">Remove</button>
                  </div>
                ))}
                <div className="pt-8 border-t border-gray-50 flex justify-between font-black text-2xl text-gray-800">
                  <span>Total</span>
                  <span className="text-blue-600">{cart.reduce((s, i) => s + parseFloat(i.price), 0)} DH</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg mt-4 shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">Order Now 🚀</button>
              </div>
            )}
          </div>
        )}

        {view === 'admin' && user?.is_admin === 1 && <AdminPanel />}
        {view === 'orders' && user?.is_admin === 1 && <OrdersDashboard />}
      </main>
    </div>
  );
}

export default App;