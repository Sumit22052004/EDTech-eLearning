type NotificationProps = {
  message: string;
  type?: 'error' | 'success' | 'info';
};

export default function Notification({ message, type = 'info' }: NotificationProps) {
  const bg =
    type === 'error'
      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
      : type === 'success'
      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
      : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200';

  return (
    <div
      className={`rounded-xl px-4 py-3 font-semibold my-4 text-center ${bg}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
