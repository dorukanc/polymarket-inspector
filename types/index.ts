export interface Position {
  asset: string;
  title: string;
  outcome: string;
  size: number;
  value: number;
  currentPrice: number;
  avgPrice: number;
}

export interface Activity {
  timestamp: number;
  type: string;
  asset: string;
  title: string;
  outcome: string;
  size: number;
  price: number;
  value: number;
  hash: string;
}
