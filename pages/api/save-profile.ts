// pages/api/save-profile.ts
import type { NextApiRequest, NextApiResponse } from 'next';

// In-memory "database" for demonstration:
// Replace with real DB in a real app!
let userProfiles: any = {};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { email, name, bio, avatar } = req.body;
    if (!email) return res.status(400).json({ error: 'Email required' });
    userProfiles[email] = { name, bio, avatar };
    return res.status(200).json({ status: 'ok', profile: userProfiles[email] });
  }
  if (req.method === 'GET') {
    const { email } = req.query;
    return res.status(200).json(userProfiles[email as string] || null);
  }
  res.status(405).end();
}
