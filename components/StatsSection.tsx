const statCards = [
  {
    title: "Tasks Overdue",
    count: "2",
    accent: "text-red-500",
    border: "border-red-200",
    dot: "bg-red-400",
    titleIcon: (
      <path
        d="M12 8v5m0 3h.01M5.5 19h13a1 1 0 0 0 .88-1.48l-6.5-12a1 1 0 0 0-1.76 0l-6.5 12A1 1 0 0 0 5.5 19Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    priorities: [
      { label: "High Priority", value: "1", color: "text-red-500", dot: "bg-red-400" },
      { label: "Medium priority", value: "1", color: "text-amber-500", dot: "bg-amber-400" },
      { label: "Low Priority", value: "0", color: "text-emerald-500", dot: "bg-emerald-400" }
    ]
  },
  {
    title: "Tasks due today",
    count: "2",
    accent: "text-amber-500",
    border: "border-amber-200",
    dot: "bg-amber-400",
    titleIcon: (
      <path
        d="M6 7h12M8 4v3m8-3v3M6 10h12m-9 4h3m-3 4h6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    ),
    priorities: [
      { label: "High Priority", value: "1", color: "text-red-500", dot: "bg-red-400" },
      { label: "Medium priority", value: "0", color: "text-amber-500", dot: "bg-amber-400" },
      { label: "Low Priority", value: "1", color: "text-emerald-500", dot: "bg-emerald-400" }
    ]
  },
  {
    title: "Upcoming Tasks",
    count: "1",
    accent: "text-sky-500",
    border: "border-sky-200",
    dot: "bg-sky-400",
    titleIcon: (
      <path
        d="M12 6v6l4 2"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    ),
    priorities: [
      { label: "High Priority", value: "0", color: "text-red-500", dot: "bg-red-400" },
      { label: "Medium priority", value: "1", color: "text-amber-500", dot: "bg-amber-400" },
      { label: "Low Priority", value: "0", color: "text-emerald-500", dot: "bg-emerald-400" }
    ]
  }
];

export function StatsSection() {
  return (
    <section className="rounded-2xl border border-border bg-white">
      <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-[0.6fr_2.4fr] md:divide-x md:divide-y-0">
        <div className="flex flex-col items-center p-4">
          <div className="w-full text-left">
            <p className="max-w-[170px] text-[13px] font-semibold text-emerald-600">
              Almost there, just a few left to complete!
            </p>
          </div>
          <div className="mt-5 flex flex-col items-center gap-4">
          <div
            className="relative flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              background:
                "conic-gradient(#3FA86A 0 65%, #E7EFEA 65% 100%)"
            }}
          >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
                <span className="text-xl font-semibold">65%</span>
              </div>
          </div>
            <div className="max-w-[150px]">
              <p className="text-[12px] font-semibold text-slate-500">
                Task Completion Rate
              </p>
              <div className="mt-2 max-w-[140px] rounded-md bg-emerald-50 px-4 py-2 text-center text-[12px] font-semibold text-emerald-700">
                13 out of 20 Tasks completed
              </div>
            </div>
        </div>
      </div>
        <div className="p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-[13px] font-semibold text-slate-600">
              <span>Tasks in Hand</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                5
              </span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {statCards.map((card) => (
              <div
                key={card.title}
                className={`rounded-[14px] border ${card.border} bg-white px-4 py-2`}
              >
                <div className="flex flex-col items-center text-center">
                <div className="text-2xl font-semibold text-slate-900">
                    {card.count}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[12px] font-semibold text-slate-500">
                    <span
                      className={`flex h-4 w-4 items-center justify-center ${
                        card.accent
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                        {card.titleIcon}
                      </svg>
                    </span>
                    <span>{card.title}</span>
                  </div>
                </div>
                <div className="mt-2 space-y-2 text-[11px] text-slate-500">
                  {card.priorities.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-full bg-slate-50 px-3 py-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
                        <span className="text-[11px] font-medium text-slate-500">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold">
                        <span className={item.color}>{item.value}</span>
                        <span className="text-slate-300">›</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
