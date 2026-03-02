const sidebarIcons = [
  {
    id: "home",
    svg: (
      <path
        d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "grid",
    svg: (
      <path
        d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "briefcase",
    svg: (
      <path
        d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1m3 4v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7m0 0 9 3 9-3"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "clipboard",
    svg: (
      <path
        d="M9 4h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 0a2 2 0 0 0-2 2"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "calendar",
    svg: (
      <path
        d="M6 5v3m12-3v3M4 9h16m-2 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "mail",
    svg: (
      <path
        d="M4 7h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm0 0 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "settings",
    svg: (
      <path
        d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm7.4 4a7.4 7.4 0 0 0-.08-1l2.08-1.6-2-3.46-2.5 1a7.6 7.6 0 0 0-1.74-1l-.3-2.66h-4l-.3 2.66a7.6 7.6 0 0 0-1.74 1l-2.5-1-2 3.46L4.68 11a7.4 7.4 0 0 0 0 2l-2.08 1.6 2 3.46 2.5-1a7.6 7.6 0 0 0 1.74 1l.3 2.66h4l.3-2.66a7.6 7.6 0 0 0 1.74-1l2.5 1 2-3.46L19.32 13c.05-.33.08-.66.08-1Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "users",
    svg: (
      <path
        d="M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6 2a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 20a5 5 0 0 1 10 0m2 0a5 5 0 0 1 4 0"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    )
  },
  {
    id: "chart",
    svg: (
      <path
        d="M5 18V8m7 10V5m7 13v-6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    )
  },
  {
    id: "file",
    svg: (
      <path
        d="M7 4h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm7 0v4h4"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    id: "help",
    svg: (
      <g>
        <path
          d="M12 18h.01M12 14a4 4 0 1 0-4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
      </g>
    )
  }
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 z-20 flex w-[60px] flex-col items-center gap-6 bg-gradient-to-b from-[#0B4C40] via-[#0F5C4D] to-[#1C7B66] py-5 text-white">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
        <div className="h-7 w-7 rounded-full bg-white/80" />
      </div>
      <nav className="flex flex-1 flex-col items-center gap-3">
        {sidebarIcons.map((icon) => (
          <button
            key={icon.id}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10"
            aria-label={icon.id}
            type="button"
          >
            <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]">
              {icon.svg}
            </svg>
          </button>
        ))}
      </nav>
    </aside>
  );
}
