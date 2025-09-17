import ccxt from "ccxt";

const binance = new ccxt.binance({
  apiKey: process.env.BINANCE_API_KEY,
  secret: process.env.BINANCE_SECRET_KEY,
});

console.log(await binance.fetchOHLCV("BTC/USDT", "1h"));
