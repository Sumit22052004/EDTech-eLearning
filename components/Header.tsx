import DarkModeToggle from "./DarkModeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow">
      <div className="mx-auto max-w-7xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Use the logo you added to /public/logo.jpg */}
          <img src="/logo.jpg" alt="TechZone Logo" className="h-20 rounded" />
        </div>
        <nav className="flex items-center gap-8 text-lg">
          <a href="/" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition">Home</a>
          <a href="/courses" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition">Courses</a>
          <a href="/profile" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition">Profile</a>
          <DarkModeToggle />
        </nav>
      </div>
    </header>
  );
}
