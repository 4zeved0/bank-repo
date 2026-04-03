// components/notification-icon.tsx
export function NotificationIcon() {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 backdrop-blur-xl border border-white/10 cursor-pointer hover:bg-gray-300 transition">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-zinc-900-"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a1 1 0 10-2 0v1.083A6 6 0 006 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white/20" />
    </div>
  );
}