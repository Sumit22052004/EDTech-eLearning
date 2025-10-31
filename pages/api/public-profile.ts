import type { NextApiRequest, NextApiResponse } from 'next';

const profiles = [
  {
    name: "Alex Winner",
    avatar: "/avatar1.jpg",
    bio: "Passionate about web development.",
    achievements: [
      { icon: "🌟", name: "First Course", description: "Completed a course" }
      // ... other badges
    ],
    certificates: [{ name: "React Fundamentals" }, { name: "JS Essentials" }],
    courses: [
      { title: "React Fundamentals", slug: "react-fundamentals" },
      { title: "JS Essentials", slug: "js-essentials" }
    ]
  },
  {
    name: "Sam Learner",
    avatar: "/avatar2.jpg",
    bio: "Learning every day!",
    achievements: [
      { icon: "🔥", name: "Streak", description: "7 days logged in" }
    ],
    certificates: [{ name: "TypeScript for Beginners" }],
    courses: [{ title: "TypeScript for Beginners", slug: "typescript-beginners" }]
  }
  // ... other users
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { user } = req.query;
  if (!user || typeof user !== 'string') return res.status(400).json({ error: "Username required" });
  const found = profiles.find(
    p => p.name.toLowerCase() === decodeURIComponent(user).toLowerCase()
  );
  if (!found) return res.status(404).json({ error: "User not found" });
  return res.status(200).json(found);
}
