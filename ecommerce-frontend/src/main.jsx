import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { CartProvider } from './components/CartContext' // Importiha

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider> {/* Ghallef App hna */}
      <App />
    </CartProvider>
  </React.StrictMode>,
)