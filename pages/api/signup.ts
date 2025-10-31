// pages/api/signup.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  // Accept any sign up for demo
  const { name, email, password } = req.body;
  res.status(200).json({
    name,
    email,
    token: "signup-token-456"
  });
}
