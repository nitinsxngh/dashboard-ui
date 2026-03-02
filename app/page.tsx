import { AssignmentTabs } from "@/components/AssignmentTabs";
import { RecentActivity } from "@/components/RecentActivity";
import { Sidebar } from "@/components/Sidebar";
import { StatsSection } from "@/components/StatsSection";
import { TaskTimeline } from "@/components/TaskTimeline";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-page">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col ml-[60px]">
          <TopBar />
          <main className="flex-1 px-6 pb-2 pt-[54px]">
            <div className="mb-2 mt-2 flex items-center gap-2 text-[12px] text-brand">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-brand">
                <path
                  d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-brand">/</span>
              <span className="font-medium text-brand">Dashboard</span>
            </div>
            <div className="border border-border bg-white p-5">
              <div className="flex items-center justify-between">
                <AssignmentTabs />
                <button
                  type="button"
                  className="rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold text-white shadow-card"
                >
                  + Task
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[2.1fr_1fr]">
                <StatsSection />
                <RecentActivity />
              </div>

              <div className="mt-4">
                <TaskTimeline />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
