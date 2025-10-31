import Link from "next/link";

type CourseCardProps = {
  title: string;
  description: string;
  slug: string;
};

export default function CourseCard({ title, description, slug }: CourseCardProps) {
  return (
    <Link href={`/courses/${slug}`}>
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-[1.03] hover:shadow-xl transition-transform duration-150 cursor-pointer p-6 flex flex-col justify-between min-h-[180px]">
        <h2 className="font-bold text-xl mb-2 text-blue-800 dark:text-blue-200 truncate">{title}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{description}</p>
        <span className="mt-auto inline-block bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 focus:bg-blue-800 transition text-center w-full">
          View Course
        </span>
      </div>
    </Link>
  );
}
