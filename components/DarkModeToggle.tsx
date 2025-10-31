import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Only access window/localStorage on client
    const localPref = window.localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (localPref) setDarkMode(localPref === 'dark');
    else setDarkMode(systemPrefersDark);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (darkMode) {
      document.documentElement.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [darkMode, mounted]);

  // Prevent SSR/CSR mismatch
  if (!mounted) return null;

  return (
    <button
      onClick={() => setDarkMode((d) => !d)}
      className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-50 px-4 py-2 rounded-xl shadow transition font-semibold"
      aria-label="Toggle Dark Mode"
      style={{ marginLeft: '1rem' }}
    >
      {darkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
