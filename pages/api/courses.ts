// pages/api/courses.ts
import type { NextApiRequest, NextApiResponse } from 'next';

const courses = [
  {
    title: "React Fundamentals",
    description: "Learn the basics of React, components, hooks, and state management.",
    slug: "react-fundamentals"
  },
  {
    title: "TypeScript for Beginners",
    description: "A step-by-step introduction to TypeScript and its use in modern web projects.",
    slug: "typescript-beginners"
  }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(courses);
}
