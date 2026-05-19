import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { EnvironmentEffects } from './components/EnvironmentEffects';
import { FogIntro } from './components/FogIntro';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { About } from './pages/About';
import { Play } from './pages/Play';
import { FlyingBee } from './components/FlyingBee';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <FogIntro />
        <div className="relative min-h-screen text-jungle-cream selection:bg-[#c8a84b] selection:text-[#1a2e1a]">
          <EnvironmentEffects />
          <FlyingBee />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/play" element={<Play />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </Router>
  );
}

