export function Spinner({ size = 6 }) {
  return (
    <svg
      className={`animate-spin w-${size} h-${size} text-indigo-600`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}
export default function Loader({ full = false }) {
  if (full)
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <Spinner size={10} />
      </div>
    );
  return (
    <div className="flex justify-center py-16">
      <Spinner size={8} />
    </div>
  );
}
