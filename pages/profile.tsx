import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '../components/Header';

export default function Profile() {
  // Get user from local storage (safe for SSR)
  const [user, setUser] = useState<{ name?: string; email?: string; bio?: string; avatar?: string }>({});
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBio, setNewBio] = useState('');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem('user');
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        setNewName(parsed.name || '');
        setNewBio(parsed.bio || '');
        setAvatarPreview(parsed.avatar || null);
      }
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  // Save updated user info
  function handleSaveProfile() {
    const updated = { ...user, name: newName, bio: newBio, avatar: avatarPreview };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
    setEditing(false);
  }

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        setAvatarPreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  // Fetch dashboard data dynamically
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const res = await fetch('/api/dashboard');
      if (!res.ok) throw new Error('Failed to fetch profile data');
      return res.json();
    }
  });

  // Fetch leaderboard data
  const { data: lb, isLoading: lbLoading, error: lbError } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const res = await fetch('/api/leaderboard');
      if (!res.ok) throw new Error('Failed to fetch leaderboard');
      return res.json();
    }
  });

  if (isLoading) return <div className="text-center text-blue-400 py-10">Loading...</div>;
  if (error) return <div className="text-center text-red-500 py-10">Error loading profile.</div>;

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto py-10 px-4">
        {/* Top User Info + Logout */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-8 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-100 mb-1">Profile</h1>
            <div className="flex items-center gap-6 mb-3">
              <img
                src={avatarPreview || user.avatar || "/default-avatar.jpg"}
                alt="Profile Avatar"
                className="h-16 w-16 rounded-full border-2 border-blue-300 dark:border-blue-500 bg-blue-100 dark:bg-blue-900 object-cover cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>
            {editing ? (
              <div>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="border rounded px-2 py-1 mb-2 block w-full"
                  placeholder="Your name"
                />
                <textarea
                  value={newBio}
                  onChange={e => setNewBio(e.target.value)}
                  placeholder="Your bio"
                  className="border rounded px-2 py-1 mb-2 w-full"
                  rows={2}
                />
                <button
                  className="bg-green-500 text-white px-4 py-1 mr-2 rounded hover:bg-green-600"
                  onClick={handleSaveProfile}
                >
                  Save
                </button>
                <button
                  className="bg-gray-300 text-gray-800 px-4 py-1 rounded hover:bg-gray-400"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="text-gray-700 dark:text-gray-200 mb-1">
                  {user.name || data.user.name}
                  <span className="text-blue-600 dark:text-blue-300">
                    ({user.email || data.user.email || "N/A"})
                  </span>
                </div>
                {user.bio && (
                  <div className="text-xs italic text-gray-500 dark:text-gray-400 mt-1">{user.bio}</div>
                )}
                <button
                  onClick={() => setEditing(true)}
                  className="mt-2 bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-6 py-2 rounded-lg shadow hover:bg-red-600 transition mt-4 sm:mt-0"
          >
            Logout
          </button>
        </section>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-100 rounded-2xl shadow p-6 text-center">
            <div className="text-3xl font-extrabold">{data.stats.coursesEnrolled}</div>
            <div className="text-lg">Courses Enrolled</div>
          </div>
          <div className="bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-100 rounded-2xl shadow p-6 text-center">
            <div className="text-3xl font-extrabold">{data.stats.totalHours}h</div>
            <div className="text-lg">Total Hours</div>
          </div>
          <div className="bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-100 rounded-2xl shadow p-6 text-center">
            <div className="text-3xl font-extrabold">{data.stats.certificates}</div>
            <div className="text-lg">Certificates</div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">My Courses & Progress</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.courses.map((course: any) => (
              <div key={course.slug} className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-5 flex flex-col">
                <h3 className="font-semibold text-lg mb-1 text-blue-800 dark:text-blue-200">{course.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2">Progress: {course.progress}%</p>
                <progress value={course.progress} max={100} className="w-full h-2 rounded bg-blue-100 mb-3" />
                <a href={`/courses/${course.slug}`} className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg mt-auto hover:bg-blue-700 transition">Continue</a>
              </div>
            ))}
          </div>
        </div>

        {/* Certificates Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">My Certificates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: data.stats.certificates }, (_, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-5 flex items-center flex-col">
                <div className="text-4xl mb-2">🎓</div>
                <h3 className="font-bold text-lg text-blue-800 dark:text-blue-200 mb-1">
                  Certificate #{idx + 1}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-2">Awarded for course completion</p>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Badges Section */}
        {data.achievements && data.achievements.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">Achievements & Badges</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {data.achievements.map((badge: any, idx: number) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center rounded-2xl shadow border p-4 transition 
                    ${badge.locked
                      ? "bg-gray-200 dark:bg-gray-800 border-gray-300 dark:border-gray-700 opacity-60 cursor-not-allowed"
                      : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
                    }`}
                  title={badge.locked ? badge.hint : badge.description}
                >
                  <div className="relative text-3xl mb-1">
                    {badge.locked
                      ? <span role="img" aria-label="locked">🔒</span>
                      : badge.icon}
                  </div>
                  <div className="font-semibold text-blue-800 dark:text-blue-200">{badge.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    {badge.locked ? badge.hint : badge.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leaderboard Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">Top Learners</h2>
          {lbLoading ? (
            <div className="text-center text-blue-400">Loading leaderboard...</div>
          ) : lbError ? (
            <div className="text-center text-red-500">Error loading leaderboard.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800">
                <thead>
                  <tr>
                    <th className="p-3 text-left">Rank</th>
                    <th className="p-3 text-left">Avatar</th>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-center">Certificates</th>
                    <th className="p-3 text-center">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {lb?.map((leader: any) => (
                    <tr
                      key={leader.name}
                      className={`border-t border-gray-100 dark:border-gray-800
                        ${leader.name === (user.name || data.user.name)
                          ? 'bg-blue-100 dark:bg-blue-900 font-bold text-blue-900 dark:text-blue-100'
                          : ''}`
                      }
                    >
                      <td className="p-3">{leader.rank}</td>
                      <td className="p-3">
                        <img
                          src={leader.avatar || "/default-avatar.jpg"}
                          alt={leader.name}
                          className="h-8 w-8 rounded-full border border-gray-300 dark:border-gray-700 object-cover inline"
                        />
                      </td>
                      <td className="p-3">
                        <a
                          href={`/users/${encodeURIComponent(leader.name)}`}
                          className="text-blue-800 dark:text-blue-300 underline hover:text-blue-500"
                        >
                          {leader.name}
                        </a>
                        {leader.name === (user.name || data.user.name) && (
                          <span className="ml-2">👈 You</span>
                        )}
                      </td>
                      <td className="p-3 text-center">{leader.certificates}</td>
                      <td className="p-3 text-center">{leader.totalHours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
