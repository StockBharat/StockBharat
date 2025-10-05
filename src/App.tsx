import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { mockProducts, mockNotifications } from './data/mockData';
import { enrichProductWithDiscount } from './utils/stockCalculations';

function App() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [showHero, setShowHero] = useState(true);

  const enrichedProducts = mockProducts.map(enrichProductWithDiscount);

  const activeStocks = enrichedProducts.filter(
    (p) => p.current_units < p.total_units && p.status === 'active'
  );

  const closingSoon = enrichedProducts.filter((p) => p.isClosingSoon);

  const waitingStocks = enrichedProducts.filter((p) => p.current_units < 6);

  const paymentActiveStocks = enrichedProducts.filter(
    (p) => p.current_units >= 6 && p.current_units < p.total_units
  );

  const selectedProduct = selectedProductId
    ? enrichedProducts.find((p) => p.id === selectedProductId)
    : null;

  const unreadNotifications = mockNotifications.filter((n) => !n.is_read).length;

  const handleGetStarted = () => {
    setShowHero(false);
    setTimeout(() => {
      const element = document.getElementById('products-section');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleJoinStock = (productId: string) => {
    alert(`Joining stock for product ${productId}! This will connect to the backend API.`);
    setSelectedProductId(null);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header notificationCount={unreadNotifications} />

      {showHero && <Hero onGetStarted={handleGetStarted} />}

      <div id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {closingSoon.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProductGrid
              products={closingSoon}
              title="🔥 Closing Soon - Last Chance!"
              onProductClick={setSelectedProductId}
            />
          </motion.div>
        )}

        {paymentActiveStocks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ProductGrid
              products={paymentActiveStocks}
              title="💰 Payment Active - Join Now!"
              onProductClick={setSelectedProductId}
            />
          </motion.div>
        )}

        {waitingStocks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ProductGrid
              products={waitingStocks}
              title="⏳ Waiting Stocks - Be the First!"
              onProductClick={setSelectedProductId}
            />
          </motion.div>
        )}

        {activeStocks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <ProductGrid
              products={activeStocks}
              title="🚀 All Active Stocks"
              onProductClick={setSelectedProductId}
            />
          </motion.div>
        )}

        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                step: '1',
                title: 'Join Stock Pool',
                description:
                  'Browse products and join the stock pool. No payment until 6 people join!',
              },
              {
                step: '2',
                title: 'Discount Grows',
                description:
                  'As more people join, your discount increases automatically up to 30% OFF!',
              },
              {
                step: '3',
                title: 'Get Delivery',
                description:
                  'Once payment is made, delivery date is fixed. Withdraw anytime before 48 hours!',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="bg-gray-900 border-t border-gray-800 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p className="text-sm">
            © 2025 StockBharat. India's First Dynamic Stock-Based Discount Platform.
          </p>
          <p className="text-xs mt-2">Jo Jyada Milenge, Woh Zyada Bachayenge!</p>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProductId(null)}
            onJoinStock={handleJoinStock}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
