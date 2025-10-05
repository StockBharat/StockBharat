import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Users, Calendar, ShoppingCart, AlertCircle } from 'lucide-react';
import { ProductWithDiscount } from '../types';
import { StockProgressBar } from './StockProgressBar';
import { formatCurrency, formatDate } from '../utils/stockCalculations';
import { useState } from 'react';

interface ProductDetailProps {
  product: ProductWithDiscount;
  onClose: () => void;
  onJoinStock: (productId: string) => void;
}

export const ProductDetail = ({ product, onClose, onJoinStock }: ProductDetailProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const isPaymentReady = product.current_units >= 6;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 p-4 flex items-center justify-between z-10">
            <h2 className="text-xl font-bold text-white">{product.name}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-800">
                  <img
                    src={product.images[selectedImage] || product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.isClosingSoon && (
                    <motion.div
                      className="absolute top-4 right-4 px-4 py-2 bg-red-500 text-white text-sm font-bold rounded-full"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      Only {product.spotsLeft} spots left!
                    </motion.div>
                  )}
                </div>

                {product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-1 aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage === index
                            ? 'border-cyan-500 scale-105'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm font-semibold rounded-full">
                      {product.category}
                    </span>
                    {isPaymentReady && (
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-semibold rounded-full">
                        Payment Active
                      </span>
                    )}
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                  <StockProgressBar
                    currentUnits={product.current_units}
                    totalUnits={product.total_units}
                    currentDiscount={product.currentDiscount}
                    basePrice={product.base_price}
                    discountedPrice={product.discountedPrice}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-xl border border-orange-500/20">
                    <div className="flex items-center gap-2 text-orange-400 mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-semibold">Current Price</span>
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {formatCurrency(product.discountedPrice)}
                    </div>
                    <div className="text-xs text-gray-400 line-through">
                      {formatCurrency(product.base_price)}
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20">
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-semibold">Stock Status</span>
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {product.current_units}/{product.total_units}
                    </div>
                    <div className="text-xs text-gray-400">
                      {product.spotsLeft} spots remaining
                    </div>
                  </div>
                </div>

                {isPaymentReady && (
                  <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-semibold">Estimated Delivery</span>
                    </div>
                    <div className="text-white font-semibold">
                      {formatDate(deliveryDate.toISOString())}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      48-hour withdrawal window available
                    </div>
                  </div>
                )}

                <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-300">
                      <span className="font-semibold text-amber-400">AI Tip:</span>{' '}
                      {product.spotsLeft <= 3
                        ? `Only ${product.spotsLeft} spots left! Join now to lock in ${product.currentDiscount.toFixed(1)}% discount.`
                        : product.current_units < 6
                        ? `${6 - product.current_units} more buyers needed to activate payment. No charge until then!`
                        : `Stock at ${product.current_units}/${product.total_units}. Each new buyer increases your discount!`}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onJoinStock(product.id)}
                  >
                    <Users className="w-5 h-5" />
                    Join Stock Pool
                  </motion.button>

                  <motion.button
                    className="px-6 py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="text-center text-sm text-gray-400">
                  Maximum discount: {product.max_discount}% • Safe & Secure Payment
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
