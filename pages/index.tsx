import React, { useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CourseCard from '../components/CourseCard';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const [search, setSearch] = useState('');

  const { data: courses, isLoading, error } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const res = await fetch('/api/courses');
      if (!res.ok) throw new Error('Failed to fetch courses');
      return res.json();
    },
  });

  const filteredCourses =
    courses?.filter(
      (course: any) =>
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <>
      <Head>
        <title>TechZone – Learn. Grow. Lead.</title>
        <meta name="description" content="TechZone is your hub for online learning, certifications, and career growth in technology. Explore curated professional courses now!" />
        <meta property="og:title" content="TechZone – Learn. Grow. Lead." />
        <meta property="og:description" content="Master cutting-edge technologies and grow your career with TechZone's curated courses." />
        <meta property="og:image" content="/logo.jpg" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="TechZone – Learn. Grow. Lead." />
        <meta name="twitter:description" content="Online certifications, tech career tracks and more at TechZone." />
        <meta name="twitter:image" content="/logo.jpg" />
      </Head>
      <Header />
      {/* HERO BANNER */}
      <section className="bg-gradient-to-r from-blue-100 to-blue-300 w-full py-8 sm:py-12 mb-8 rounded-b-3xl shadow text-center px-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-2">Welcome to TechZone</h2>
        <p className="text-base sm:text-lg text-blue-800 max-w-xl mx-auto">
          The easiest way to learn new skills online. Browse curated courses in modern web development!
        </p>
      </section>
      {/* SEARCH BAR */}
      <div className="w-full mb-6 flex justify-center px-2">
        <label htmlFor="course-search" className="sr-only">Search courses</label>
        <input
          id="course-search"
          type="text"
          placeholder="Search courses..."
          className="px-4 py-3 rounded-xl border border-gray-300 shadow w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <main className="max-w-4xl mx-auto py-8 md:py-10 px-2 sm:px-4 bg-white rounded-2xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-blue-900 tracking-tight text-center">
          Browse Courses
        </h1>
        {isLoading && (
          <div className="text-center text-gray-400 text-lg">Loading...</div>
        )}
        {error && (
          <div className="text-center text-red-500 text-lg">Error loading courses.</div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course: any) => (
              <CourseCard
                key={course.slug}
                title={course.title}
                description={course.description}
                slug={course.slug}
              />
            ))
          ) : !isLoading && (
            <div className="text-center text-gray-500 text-lg col-span-full">
              No courses found for your search.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
