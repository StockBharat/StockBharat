import { motion } from 'framer-motion';
import { TrendingUp, Users, Clock } from 'lucide-react';
import { ProductWithDiscount } from '../types';
import { StockProgressBar } from './StockProgressBar';

interface ProductCardProps {
  product: ProductWithDiscount;
  onClick: () => void;
}

export const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const isPaymentReady = product.current_units >= 6;

  return (
    <motion.div
      className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl overflow-hidden cursor-pointer group border border-gray-700 hover:border-cyan-500/50 transition-all"
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />

        {product.isClosingSoon && (
          <motion.div
            className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Clock className="w-3 h-3" />
            Closing Soon!
          </motion.div>
        )}

        {product.current_units >= 6 && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
            <Users className="w-3 h-3" />
            Payment Active
          </div>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2">
            {product.description}
          </p>
        </div>

        <StockProgressBar
          currentUnits={product.current_units}
          totalUnits={product.total_units}
          currentDiscount={product.currentDiscount}
          basePrice={product.base_price}
          discountedPrice={product.discountedPrice}
          showDetails={false}
        />

        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 line-through text-sm">
                ₹{product.base_price.toLocaleString()}
              </span>
              <span className="text-emerald-400 font-bold text-lg">
                ₹{Math.floor(product.discountedPrice).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
              <TrendingUp className="w-3 h-3" />
              {product.currentDiscount.toFixed(1)}% OFF
            </div>
          </div>

          <motion.button
            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
              isPaymentReady
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600'
            } text-white`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Stock
          </motion.button>
        </div>

        <div className="text-center text-xs text-gray-500">
          {product.spotsLeft} spots left • Up to {product.max_discount}% OFF
        </div>
      </div>
    </motion.div>
  );
};
