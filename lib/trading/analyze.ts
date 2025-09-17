import { binance } from "./binance";

/**
 * [ timestamp, open, high, low, close, volume ]
 *
 * open: 开盘价 - The price at which the first trade was executed at the beginning of the period
 * high: 最高价 - The highest price reached during the period
 * low: 最低价 - The lowest price reached during the period
 * close: 收盘价 - The price at which the last trade was executed at the end of the period
 * volume: 交易量 - The total trading volume during the period
 */
export const getOHLCV = async (
  timeframe = "1h",
  symbol = "BTC/USDT",
  days = 30
) => {
  const now = new Date();
  const since = now.setDate(now.getDate() - days);
  const limit = days * 24; // For hourly data, we need 24 candles per day

  return await binance.fetchOHLCV(symbol, timeframe, since, limit);
};

/**
 * Get hourly price data for the past 30 days
 */
export const getLast30DaysHourlyData = async (symbol = "BTC/USDT") => {
  return await getOHLCV("1h", symbol, 30);
};
