const activities = [
  {
    id: "doc-add",
    title: "Documents task (TA-ABC16)",
    description: "has been added to General.",
    user: "Yash Manocha",
    time: "02-05-2025 · 10:45",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    icon: (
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
    id: "task-mod",
    title: "Task (TA-ABC16)",
    description: "has been modified.",
    user: "Ravi Kumar",
    time: "04-05-2025 · 22:00",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    icon: (
      <path
        d="M7 7h10M7 12h10M7 17h6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    )
  },
  {
    id: "status-mod",
    title: "Task (TA-ABC16)",
    description: "status has been modified from pending to completed.",
    user: "Divya Sharma",
    time: "05-05-2025 · 14:25",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
    icon: (
      <path
        d="M6 12l4 4 8-8"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  }
];

const splitDateTime = (value: string) => {
  const parts = value.split("·").map((part) => part.trim());
  return {
    date: parts[0] ?? "",
    time: parts[1] ?? ""
  };
};

export function RecentActivity() {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-card">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="relative flex items-center gap-2 pr-4 text-[14px] font-semibold text-slate-700">
          <span>Recent Activity</span>
          <span className="absolute -right-1 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[9px] font-semibold text-white">
            14
          </span>
        </div>
        <div className="h-6 w-6 rounded-full border border-border" />
      </div>
      <div className="mt-3 max-h-none space-y-3 overflow-y-visible pr-1 lg:max-h-[210px] lg:overflow-y-auto">
        {activities.map((activity) => {
          const { date, time } = splitDateTime(activity.time);

          return (
          <div
            key={activity.id}
            className="rounded-xl border border-border/60 bg-white p-4 shadow-card"
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full ${activity.iconBg} ${activity.iconColor}`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  {activity.icon}
                </svg>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-slate-700">
                  {activity.title} <span className="font-normal text-slate-500">{activity.description}</span>
                </p>
                <div className="mt-2 flex items-center text-[11px] text-slate-400">
                  <span className="flex min-w-0 flex-1 items-center gap-1 pr-3">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                      <path
                        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 8a6 6 0 0 1 12 0"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                    {activity.user}
                  </span>
                  <span className="ml-auto flex shrink-0 items-center gap-2 text-slate-400">
                    <span className="flex items-center gap-1">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                        <path
                          d="M6 5v3m12-3v3M4 9h16m-2 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                        <path
                          d="M12 6v6l4 2"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </svg>
                      {time}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}
