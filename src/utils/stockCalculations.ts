import { Product, ProductWithDiscount } from '../types';

export const calculateDiscount = (currentUnits: number, totalUnits: number, maxDiscount: number): number => {
  if (currentUnits === 0) return 0;
  return (currentUnits / totalUnits) * maxDiscount;
};

export const calculateDiscountedPrice = (basePrice: number, discount: number): number => {
  return basePrice - (basePrice * discount) / 100;
};

export const shouldTriggerPayment = (currentUnits: number): boolean => {
  return currentUnits >= 6;
};

export const isClosingSoon = (currentUnits: number, totalUnits: number): boolean => {
  return currentUnits >= totalUnits - 2;
};

export const getSpotsLeft = (currentUnits: number, totalUnits: number): number => {
  return totalUnits - currentUnits;
};

export const enrichProductWithDiscount = (product: Product): ProductWithDiscount => {
  const currentDiscount = calculateDiscount(
    product.current_units,
    product.total_units,
    product.max_discount
  );
  const discountedPrice = calculateDiscountedPrice(product.base_price, currentDiscount);
  const spotsLeft = getSpotsLeft(product.current_units, product.total_units);
  const closingSoon = isClosingSoon(product.current_units, product.total_units);

  return {
    ...product,
    currentDiscount,
    discountedPrice,
    spotsLeft,
    isClosingSoon: closingSoon,
  };
};

export const getDeliveryDate = (): Date => {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);
  return deliveryDate;
};

export const getWithdrawalDeadline = (deliveryDate: Date): Date => {
  const withdrawalDeadline = new Date(deliveryDate);
  withdrawalDeadline.setHours(withdrawalDeadline.getHours() - 48);
  return withdrawalDeadline;
};

export const canWithdraw = (withdrawalUntil: string): boolean => {
  return new Date() < new Date(withdrawalUntil);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};
