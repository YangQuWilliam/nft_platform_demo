import type { NextApiRequest, NextApiResponse } from 'next';

const ALCHEMY_KEY = process.env.ALCHEMY_API_KEY;

const RPC_URLS: Record<string, string> = {
  eth: ALCHEMY_KEY ? `https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}` : 'https://cloudflare-eth.com',
  polygon: ALCHEMY_KEY ? `https://polygon-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}` : 'https://polygon-bor-rpc.publicnode.com',
  bsc: 'https://bsc-dataseed.binance.org',
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const chain = req.query.chain as string;
  const rpcUrl = RPC_URLS[chain];
  if (!rpcUrl) return res.status(400).json({ error: 'Unknown chain' });

  try {
    const response = await fetch(rpcUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({ error: 'RPC request failed', detail: String(err) });
  }
}
