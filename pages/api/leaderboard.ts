// frontend/pages/api/leaderboard.ts
import type { NextApiRequest, NextApiResponse } from 'next';

const leaderboard = [
  { name: "Alex Winner", certificates: 5, totalHours: 42, rank: 1 },
  { name: "Sam Learner", certificates: 2, totalHours: 17, rank: 2 },
  { name: "Priya Achiever", certificates: 2, totalHours: 11, rank: 3 }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(leaderboard);
}
