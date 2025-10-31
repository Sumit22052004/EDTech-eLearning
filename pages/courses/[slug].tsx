import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useQuery } from '@tanstack/react-query';

export default function CourseDetail() {
  const router = useRouter();
  const { slug } = router.query;

  const { data: course, isLoading, error } = useQuery({
    queryKey: ['course', slug],
    queryFn: async () => {
      if (!slug) return null;
      const res = await fetch(`/api/courses/${slug}`);
      if (!res.ok) throw new Error('Failed to fetch course');
      return res.json();
    },
    enabled: !!slug // only fetch if slug is available
  });

  return (
    <>
      <Head>
        <title>{course ? `${course.title} | TechZone` : 'Course | TechZone'}</title>
        <meta name="description" content={course?.description || 'Course details'} />
      </Head>
      <Header />
      <main className="max-w-3xl mx-auto py-12 px-4 bg-white dark:bg-gray-900 rounded-2xl shadow-lg mt-10">
        {!slug || isLoading ? (
          <div className="text-center text-blue-400 text-lg">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500 text-lg">Error loading course</div>
        ) : !course ? (
          <div className="text-center text-red-500 text-lg">Course not found</div>
        ) : (
          <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
            <h1 className="text-4xl font-bold text-blue-900 dark:text-blue-200 mb-4">{course.title}</h1>
            <p className="text-lg text-gray-800 dark:text-gray-50 mb-6">{course.description}</p>
            <div className="mb-8">
              <h2 className="font-semibold text-2xl mb-2 text-blue-700 dark:text-blue-400">Course Details</h2>
              <p className="text-gray-700 dark:text-gray-300">
                {course.details || "More details coming soon."}
              </p>
            </div>
            <a
              href="/profile"
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Go to My Profile
            </a>
            <div className="mt-6">
              <button 
                className="text-blue-600 dark:text-blue-300 underline" 
                onClick={() => router.back()}
              >
                &larr; Back
              </button>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
