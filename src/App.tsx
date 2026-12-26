import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ScrollManager from './components/layout/ScrollManager';
import Catalogo from './pages/Catalogo';
import Cotizacion from './pages/Cotizacion';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProductDetail from './pages/ProductDetail';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="contenido">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalogo />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/cotizacion" element={<Cotizacion />} />
              <Route path="/carrito" element={<Navigate to="/cotizacion" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
