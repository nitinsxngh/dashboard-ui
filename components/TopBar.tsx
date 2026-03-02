export function TopBar() {
  return (
    <header className="fixed left-[60px] right-0 top-0 z-10 flex items-center justify-between border-b border-border bg-white px-6 py-2.5">
      <h1 className="text-[18px] font-semibold text-slate-900">Dashboard</h1>
      <div className="flex items-center gap-4">
        <button
          className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white"
          type="button"
          aria-label="notifications"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-slate-500">
            <path
              d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 20a2 2 0 0 0 4 0"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[9px] font-semibold text-white ring-2 ring-white">
            7
          </span>
        </button>
        <span className="h-5 w-px bg-border" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4">
              <path
                d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 8a6 6 0 0 1 12 0"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-400">
            <path
              d="M7 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
