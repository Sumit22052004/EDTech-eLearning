// frontend/pages/api/dashboard.ts
import type { NextApiRequest, NextApiResponse } from 'next';

const dashboardData = {
  user: {
    name: "Sam Learner",
  },
  stats: {
    coursesEnrolled: 3,
    totalHours: 17,
    certificates: 2,
  },
  courses: [
    {
      title: "React Fundamentals",
      progress: 70,
      slug: "react-fundamentals",
    },
    {
      title: "TypeScript for Beginners",
      progress: 25,
      slug: "typescript-beginners",
    },
    {
      title: "JavaScript Essentials",
      progress: 100,
      slug: "js-essentials",
    }
  ],
  achievements: [
    {
      icon: "🌟",
      name: "First Course",
      description: "Completed a course"
    },
    {
      icon: "🔥",
      name: "Learning Streak",
      description: "Logged in 7 days in a row"
    },
    {
      icon: "🎯",
      name: "Quiz Master",
      description: "Scored 100% in a quiz"
    },
    {
      icon: "🏅",
      name: "Certificate Collector",
      description: "Earned 3 certificates"
    }
  ]
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(dashboardData);
}
