import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import Header from '../components/Header';

export default function PublicUserProfile() {
  const router = useRouter();
  const { username } = router.query;

  const { data, isLoading, error } = useQuery({
    queryKey: ['public-profile', username],
    queryFn: async () => {
      if (!username) return null;
      const res = await fetch(`/api/public-profile?user=${username}`);
      if (!res.ok) throw new Error('Failed to fetch user profile');
      return res.json();
    },
    enabled: !!username,
  });

  if (!username || isLoading) return <div className="text-center py-10 text-blue-400">Loading...</div>;
  if (error || !data) return <div className="text-center py-10 text-red-500">User not found.</div>;

  return (
    <>
      <Header />
      <main className="max-w-xl mx-auto py-10 px-4">
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-8 mb-8 flex flex-col items-center">
          <img
            src={data.avatar || '/default-avatar.jpg'}
            alt={data.name}
            className="h-16 w-16 rounded-full border mb-4"
          />
          <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-100 mb-2">{data.name}</h1>
          <div className="text-gray-500 dark:text-gray-400 mb-6">{data.bio || ""}</div>
        </section>

        {/* Achievements */}
        {data.achievements && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-4">Achievements & Badges</h2>
            <div className="grid grid-cols-2 gap-6">
              {data.achievements.map((badge: any, idx: number) => (
                <div key={idx} className="flex flex-col items-center bg-white dark:bg-gray-900 rounded-2xl shadow border p-4">
                  <div className="text-3xl mb-1">{badge.icon}</div>
                  <div className="font-semibold text-blue-800 dark:text-blue-200">{badge.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 text-center">{badge.description}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certificates & Courses */}
        {data.certificates && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-4">Certificates</h2>
            <div className="grid grid-cols-1 gap-4">
              {data.certificates.map((cert: any, idx: number) => (
                <div key={idx} className="bg-white dark:bg-gray-900 rounded-2xl shadow border p-4 flex items-center">
                  <div className="text-2xl mr-3">🎓</div>
                  <div>
                    <div className="font-bold text-blue-800 dark:text-blue-200">Certificate #{idx + 1}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{cert.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Courses */}
        {data.courses && (
          <section>
            <h2 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-4">Courses</h2>
            <ul className="list-disc ml-8 text-gray-700 dark:text-gray-200">
              {data.courses.map((c: any) => (
                <li key={c.slug}>{c.title}</li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
