export const formatPrice = (price) => {
    if (price <0.01 ) return price.toFixed(8);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
     }).format(price);
}

export const formatMarketCap = (MarketCap) => {
    if (MarketCap >= 1e12) return `${(MarketCap / 1e12).toFixed(2)}T`;
    if (MarketCap >= 1e9) return `${(MarketCap / 1e9).toFixed(2)}B`;
    if (MarketCap >= 1e6) return `${(MarketCap / 1e6).toFixed(2)}M`;
    if (MarketCap >= 1e3) return `${(MarketCap / 1e3).toFixed(2)}K`;
    return MarketCap.toLocaleString();
}