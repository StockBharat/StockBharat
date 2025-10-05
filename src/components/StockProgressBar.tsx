import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/stockCalculations';

interface StockProgressBarProps {
  currentUnits: number;
  totalUnits: number;
  currentDiscount: number;
  basePrice: number;
  discountedPrice: number;
  showDetails?: boolean;
}

export const StockProgressBar = ({
  currentUnits,
  totalUnits,
  currentDiscount,
  basePrice,
  discountedPrice,
  showDetails = true,
}: StockProgressBarProps) => {
  const progress = (currentUnits / totalUnits) * 100;
  const isPaymentReady = currentUnits >= 6;
  const isFull = currentUnits >= totalUnits;

  return (
    <div className="space-y-3">
      <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${
            isFull
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
              : isPaymentReady
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
              : 'bg-gradient-to-r from-orange-500 to-amber-500'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <div className="absolute inset-0 flex items-center justify-between px-2 text-xs font-bold text-white">
          {Array.from({ length: totalUnits }).map((_, i) => (
            <div
              key={i}
              className={`w-1 h-1 rounded-full ${
                i < currentUnits ? 'bg-white/50' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {showDetails && (
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">
              {currentUnits}/{totalUnits} Joined
            </span>
            {isPaymentReady && !isFull && (
              <motion.span
                className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full font-semibold"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Payment Active
              </motion.span>
            )}
            {isFull && (
              <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-semibold">
                Full!
              </span>
            )}
          </div>
          <div className="text-right">
            <div className="text-emerald-400 font-bold">
              {currentDiscount.toFixed(1)}% OFF
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 line-through text-xs">
                {formatCurrency(basePrice)}
              </span>
              <span className="text-white font-bold">
                {formatCurrency(discountedPrice)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
