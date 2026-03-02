const timeline = [
  {
    date: "8th May",
    day: "Wednesday",
    status: "1 Overdue",
    statusColor: "text-red-500",
    tasks: [
      {
        title: "Directory - Team",
        subtitle: "General",
        time: "10:00",
        code: "TE-ABC12",
        accentBorder: "border-r-4 border-amber-400",
        accentBg: "bg-amber-50",
        dot: "bg-purple-400"
      },
      {
        title: "Directory - Vendor",
        subtitle: "Follow up",
        time: "09:00",
        code: "VE-AB001",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-amber-400"
      },
      {
        title: "Booking - OS",
        subtitle: "Documents",
        time: "13:00",
        code: "OS-ABC15",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-blue-400"
      }
    ]
  },
  {
    date: "9th May",
    day: "Thursday",
    status: "1 Overdue",
    statusColor: "text-red-500",
    tasks: [
      {
        title: "Booking - OS",
        subtitle: "Documents",
        time: "15:30",
        code: "OS-ABC16",
        accentBorder: "border-r-4 border-red-400",
        accentBg: "bg-red-50",
        dot: "bg-red-400"
      },
      {
        title: "General",
        subtitle: "Documents",
        time: "09:00",
        code: "OS-ABC13",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-slate-300"
      },
      {
        title: "Booking - OS",
        subtitle: "Follow up",
        time: "14:00",
        code: "OS-ABC13",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-emerald-400"
      },
      {
        title: "Booking - Limitless",
        subtitle: "Feedback",
        time: "17:30",
        code: "LI-ABC12",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-indigo-400"
      }
    ]
  },
  {
    date: "10th May",
    day: "Friday",
    status: "2 Due",
    statusColor: "text-amber-500",
    tasks: [
      {
        title: "Booking - OS",
        subtitle: "Documents",
        time: "10:00",
        code: "OS-ABC12",
        accentBorder: "border-r-4 border-red-400",
        accentBg: "bg-red-50",
        dot: "bg-red-400"
      },
      {
        title: "Directory - Customer",
        subtitle: "Finance",
        time: "15:00",
        code: "DI-ABC11",
        accentBorder: "border-r-4 border-emerald-400",
        accentBg: "bg-emerald-50",
        dot: "bg-emerald-400"
      }
    ]
  },
  {
    date: "11th May",
    day: "Saturday",
    status: "1 Upcoming",
    statusColor: "text-sky-500",
    tasks: [
      {
        title: "Directory - Vendor",
        subtitle: "Feedback",
        time: "10:00",
        code: "VE-AB001",
        accentBorder: "border-r-4 border-amber-400",
        accentBg: "bg-amber-50",
        dot: "bg-amber-400"
      },
      {
        title: "Booking - OS",
        subtitle: "Follow up",
        time: "13:30",
        code: "OS-ABC17",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-blue-400"
      },
      {
        title: "Booking - Limitless",
        subtitle: "Feedback",
        time: "17:30",
        code: "LI-ABC13",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-emerald-400"
      }
    ]
  },
  {
    date: "12th May",
    day: "Sunday",
    status: "No Upcoming",
    statusColor: "text-slate-400",
    tasks: [
      {
        title: "Booking - Limitless",
        subtitle: "Documents",
        time: "10:30",
        code: "LI-ABC14",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-emerald-400"
      },
      {
        title: "General",
        subtitle: "Feedback",
        time: "16:00",
        code: "GE-ABC10",
        accentBorder: "",
        accentBg: "bg-white",
        dot: "bg-slate-300"
      }
    ]
  }
];

export function TaskTimeline() {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-slate-800">Task Timeline</h2>
        <div className="flex items-center gap-3 text-[12px] text-slate-500">
          <button className="text-slate-400" type="button" aria-label="previous">
            ◀
          </button>
          <span className="font-medium text-slate-600">
            May 8th, 2025 - May 12th, 2025
          </span>
          <button className="text-slate-400" type="button" aria-label="next">
            ▶
          </button>
        </div>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-white text-slate-400"
          aria-label="expand"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4">
            <circle cx="9" cy="7" r="1.3" fill="currentColor" />
            <circle cx="15" cy="7" r="1.3" fill="currentColor" />
            <circle cx="9" cy="12" r="1.3" fill="currentColor" />
            <circle cx="15" cy="12" r="1.3" fill="currentColor" />
            <circle cx="9" cy="17" r="1.3" fill="currentColor" />
            <circle cx="15" cy="17" r="1.3" fill="currentColor" />
          </svg>
        </button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {timeline.map((day) => (
          <div
            key={day.date}
            className="rounded-2xl border border-border bg-white p-3 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold text-slate-700">
                  {day.date}
                </p>
                <p className="text-[11px] text-slate-400">{day.day}</p>
              </div>
              <span
                className={`rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold ${day.statusColor}`}
              >
                {day.status}
              </span>
            </div>
            <div className="mt-3 space-y-3">
              {day.tasks.map((task) => (
                <div
                  key={`${day.date}-${task.title}-${task.time}`}
                  className={`rounded-xl border border-border p-3 shadow-card ${task.accentBg} ${task.accentBorder}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[12px] font-semibold text-slate-700">
                        {task.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{task.subtitle}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                      {task.code}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-400">
                    <span className={`h-2 w-2 rounded-full ${task.dot}`} />
                    <span>{task.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
