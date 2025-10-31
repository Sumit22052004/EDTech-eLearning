// pages/api/login.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const { email, password } = req.body;
  // Demo credentials
  if (email === 'demo@demo.com' && password === 'demo123') {
    res.status(200).json({
      name: "Demo User",
      email,
      token: "demo-token-123"
    });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
}
