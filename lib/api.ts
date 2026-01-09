import { Position, Activity } from '../types';

export async function fetchPositions(address: string): Promise<Position[]> {
  const response = await fetch(`https://data-api.polymarket.com/positions?user=${address}`);
  if (!response.ok) throw new Error(`Positions API Error: ${response.statusText}`);
  
  const data = await response.json();
  
  if (!Array.isArray(data)) return [];

  // Map initial data
  const positions: Position[] = data.map((pos: any) => ({
    asset: pos.asset,
    title: pos.title || pos.market || 'Unknown Market',
    outcome: pos.outcome || 'N/A',
    size: parseFloat(pos.size) || 0,
    value: 0, // Will calculate with live price
    currentPrice: 0, // Will fetch
    avgPrice: parseFloat(pos.avgPrice) || 0
  }));

  // Fetch live prices in parallel
  const positionsWithPrices = await Promise.all(
    positions.map(async (pos) => {
      try {
        const res = await fetch(`https://clob.polymarket.com/price?token_id=${pos.asset}&side=SELL`);
        if (res.ok) {
          const priceData = await res.json();
          const price = parseFloat(priceData.price) || 0;
          return { ...pos, currentPrice: price, value: pos.size * price };
        }
      } catch (e) {
        console.error(`Failed to fetch price for ${pos.asset}`, e);
      }
      return pos;
    })
  );

  return positionsWithPrices;
}

export async function fetchActivity(address: string): Promise<Activity[]> {
  const response = await fetch(`https://data-api.polymarket.com/activity?user=${address}&limit=500`);
  if (!response.ok) throw new Error(`Activity API Error: ${response.statusText}`);

  const data = await response.json();

  if (!Array.isArray(data)) return [];

  return data.map((act: any) => ({
    timestamp: act.timestamp * 1000,
    type: act.type || 'Trade',
    asset: act.asset,
    title: act.title || 'Unknown Market',
    outcome: act.outcome || 'N/A',
    size: parseFloat(act.size) || 0,
    price: parseFloat(act.price) || 0,
    value: (parseFloat(act.size) || 0) * (parseFloat(act.price) || 0),
    hash: act.transactionHash || ''
  }));
}
