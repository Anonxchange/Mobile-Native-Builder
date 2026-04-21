export type Coin = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  color: string;
  spark: number[];
};

export const COINS: Coin[] = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    price: 96420.55,
    change24h: 2.41,
    color: "#F7931A",
    spark: [40, 42, 41, 44, 46, 45, 48, 50, 49, 52, 54, 53, 56, 58, 60, 62],
  },
  {
    id: "eth",
    symbol: "ETH",
    name: "Ethereum",
    price: 3320.18,
    change24h: 1.12,
    color: "#627EEA",
    spark: [50, 49, 51, 52, 50, 53, 55, 54, 56, 55, 57, 58, 57, 59, 60, 61],
  },
  {
    id: "sol",
    symbol: "SOL",
    name: "Solana",
    price: 198.24,
    change24h: -1.34,
    color: "#9945FF",
    spark: [60, 62, 61, 58, 57, 56, 54, 55, 53, 52, 51, 50, 49, 51, 50, 48],
  },
  {
    id: "usdt",
    symbol: "USDT",
    name: "Tether",
    price: 1.0,
    change24h: 0.01,
    color: "#26A17B",
    spark: [50, 50, 51, 50, 50, 50, 51, 50, 50, 50, 50, 51, 50, 50, 50, 50],
  },
  {
    id: "bnb",
    symbol: "BNB",
    name: "BNB",
    price: 685.42,
    change24h: 0.84,
    color: "#F3BA2F",
    spark: [45, 46, 47, 46, 48, 49, 48, 50, 51, 50, 52, 53, 52, 54, 55, 56],
  },
  {
    id: "xrp",
    symbol: "XRP",
    name: "XRP",
    price: 2.32,
    change24h: 3.82,
    color: "#23292F",
    spark: [40, 42, 44, 43, 45, 47, 46, 48, 50, 52, 54, 53, 55, 57, 59, 61],
  },
  {
    id: "ada",
    symbol: "ADA",
    name: "Cardano",
    price: 0.92,
    change24h: -0.45,
    color: "#0033AD",
    spark: [55, 54, 53, 52, 51, 52, 51, 50, 49, 50, 49, 48, 47, 48, 47, 46],
  },
  {
    id: "doge",
    symbol: "DOGE",
    name: "Dogecoin",
    price: 0.38,
    change24h: 5.12,
    color: "#C2A633",
    spark: [40, 41, 43, 42, 45, 47, 49, 51, 53, 52, 54, 56, 58, 60, 62, 64],
  },
];

export type Holding = {
  coinId: string;
  amount: number;
};

export const HOLDINGS: Holding[] = [
  { coinId: "btc", amount: 0.0428 },
  { coinId: "eth", amount: 1.245 },
  { coinId: "usdt", amount: 1280.5 },
  { coinId: "sol", amount: 12.4 },
];

export type Transaction = {
  id: string;
  type: "send" | "receive" | "swap" | "buy" | "stake";
  coinId: string;
  amount: number;
  fiatValue: number;
  date: string;
  counterparty?: string;
  status: "completed" | "pending" | "failed";
};

export const TRANSACTIONS: Transaction[] = [
  {
    id: "tx1",
    type: "receive",
    coinId: "btc",
    amount: 0.0125,
    fiatValue: 1205.26,
    date: "2026-04-20T14:22:00Z",
    counterparty: "External wallet",
    status: "completed",
  },
  {
    id: "tx2",
    type: "swap",
    coinId: "eth",
    amount: 0.5,
    fiatValue: 1660.09,
    date: "2026-04-20T09:45:00Z",
    counterparty: "BTC → ETH",
    status: "completed",
  },
  {
    id: "tx3",
    type: "send",
    coinId: "usdt",
    amount: 250,
    fiatValue: 250,
    date: "2026-04-19T18:10:00Z",
    counterparty: "0x9f2…4a1c",
    status: "completed",
  },
  {
    id: "tx4",
    type: "buy",
    coinId: "sol",
    amount: 5,
    fiatValue: 991.2,
    date: "2026-04-18T11:30:00Z",
    counterparty: "Visa •••• 4421",
    status: "completed",
  },
  {
    id: "tx5",
    type: "stake",
    coinId: "eth",
    amount: 0.25,
    fiatValue: 830.05,
    date: "2026-04-17T08:05:00Z",
    counterparty: "Pexly Earn",
    status: "pending",
  },
];

export type NewsItem = {
  id: string;
  category: string;
  title: string;
  source: string;
  time: string;
  sentiment: "bullish" | "bearish" | "neutral";
};

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    category: "Bitcoin",
    title: "BTC reclaims $96K as ETF inflows hit weekly record",
    source: "Coindesk",
    time: "2h",
    sentiment: "bullish",
  },
  {
    id: "n2",
    category: "Ethereum",
    title: "Pectra upgrade lands on mainnet, gas down 18%",
    source: "The Block",
    time: "4h",
    sentiment: "bullish",
  },
  {
    id: "n3",
    category: "Macro",
    title: "Fed signals patience as inflation cools to 2.4%",
    source: "Reuters",
    time: "6h",
    sentiment: "neutral",
  },
  {
    id: "n4",
    category: "Solana",
    title: "Solana TPS hits new high amid DePIN surge",
    source: "Decrypt",
    time: "9h",
    sentiment: "bullish",
  },
];

export type Prediction = {
  id: string;
  coinId: string;
  horizon: string;
  target: number;
  confidence: number;
  direction: "up" | "down";
};

export const PREDICTIONS: Prediction[] = [
  {
    id: "p1",
    coinId: "btc",
    horizon: "7d",
    target: 102500,
    confidence: 0.74,
    direction: "up",
  },
  {
    id: "p2",
    coinId: "eth",
    horizon: "7d",
    target: 3580,
    confidence: 0.68,
    direction: "up",
  },
  {
    id: "p3",
    coinId: "sol",
    horizon: "30d",
    target: 175,
    confidence: 0.55,
    direction: "down",
  },
];

export type GiftCard = {
  id: string;
  brand: string;
  category: string;
  discount: number;
  color: string;
};

export const GIFT_CARDS: GiftCard[] = [
  { id: "gc1", brand: "Amazon", category: "Shopping", discount: 4, color: "#FF9900" },
  { id: "gc2", brand: "Apple", category: "Tech", discount: 3, color: "#0A0A0A" },
  { id: "gc3", brand: "Steam", category: "Gaming", discount: 6, color: "#1B2838" },
  { id: "gc4", brand: "Netflix", category: "Streaming", discount: 5, color: "#E50914" },
  { id: "gc5", brand: "Spotify", category: "Music", discount: 4, color: "#1DB954" },
  { id: "gc6", brand: "Uber", category: "Transport", discount: 5, color: "#000000" },
];

export type EarnProduct = {
  id: string;
  coinId: string;
  apy: number;
  term: string;
  type: "Flexible" | "Fixed";
};

export const EARN_PRODUCTS: EarnProduct[] = [
  { id: "e1", coinId: "btc", apy: 3.2, term: "Flexible", type: "Flexible" },
  { id: "e2", coinId: "eth", apy: 4.8, term: "30 days", type: "Fixed" },
  { id: "e3", coinId: "usdt", apy: 8.5, term: "Flexible", type: "Flexible" },
  { id: "e4", coinId: "sol", apy: 6.4, term: "60 days", type: "Fixed" },
];
