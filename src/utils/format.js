export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatCurrency = (amount, currency = 'LNT') => {
  return `${amount} ${currency}`;
};

export const formatScore = (score) => {
  return `${score}/100`;
};
