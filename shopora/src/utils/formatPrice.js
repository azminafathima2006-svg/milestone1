const USD_TO_INR = 93.04;

export const formatPrice = (price) => {
  return `₹${(price * USD_TO_INR).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
};