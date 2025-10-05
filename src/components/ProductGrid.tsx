import { motion } from 'framer-motion';
import { ProductWithDiscount } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: ProductWithDiscount[];
  title: string;
  onProductClick: (productId: string) => void;
}

export const ProductGrid = ({ products, title, onProductClick }: ProductGridProps) => {
  if (products.length === 0) return null;

  return (
    <div className="mb-12">
      <motion.h2
        className="text-3xl font-bold text-white mb-8"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ProductCard
              product={product}
              onClick={() => onProductClick(product.id)}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
