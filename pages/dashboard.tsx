import Header from '../components/Header';
import { useQuery } from '@tanstack/react-query';

export default function Dashboard() {
  // Get user from local storage (fake auth)
  const user = typeof window !== "undefined" ? JSON.parse(localStorage.getItem('user') || '{}') : {};

  function handleLogout() {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  // Fetch dashboard data dynamically
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const res = await fetch('/api/dashboard');
      if (!res.ok) throw new Error('Failed to fetch dashboard data');
      return res.json();
    }
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading dashboard.</div>;

  return (
    <>
      <Header />
      {/* User Profile and Logout */}
      <div className="flex justify-end mx-4 mt-4">
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
        <div className="ml-4 bg-gray-200 px-4 py-2 rounded text-gray-700">
          {user.name || 'Guest'} {user.email && `(${user.email})`}
        </div>
      </div>
      <main className="max-w-5xl mx-auto py-10 px-4">
        {/* Dashboard Welcome */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-xl shadow mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">
            Welcome, {data.user.name}
          </h1>
          <p className="text-lg">
            Track your progress, browse enrolled courses, and discover new learning opportunities!
          </p>
        </section>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-500 mb-2">
              {data.stats.coursesEnrolled}
            </div>
            <div className="text-gray-700 dark:text-gray-200">Courses Enrolled</div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 text-center">
            <div className="text-3xl font-bold text-purple-500 mb-2">
              {data.stats.totalHours}h
            </div>
            <div className="text-gray-700 dark:text-gray-200">
              Total Learning Hours
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-500 mb-2">
              {data.stats.certificates}
            </div>
            <div className="text-gray-700 dark:text-gray-200">
              Certificates Earned
            </div>
          </div>
        </div>

        {/* Enrolled Courses List */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Your Courses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.courses.map((course: any) => (
              <div
                key={course.slug}
                className="bg-white dark:bg-gray-800 rounded-xl shadow border p-5"
              >
                <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">
                  {course.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  Progress: {course.progress}%
                </p>
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  Continue
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
