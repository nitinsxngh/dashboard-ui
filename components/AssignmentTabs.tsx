"use client";

import { useState } from "react";

const tabs = ["Assigned to me", "Assigned by me"] as const;

export function AssignmentTabs() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);
  const activeIndex = tabs.indexOf(activeTab);

  return (
    <div className="relative grid grid-cols-2 rounded-[10px] bg-slate-100 p-1">
      <span
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[8px] bg-brand shadow-card transition-transform duration-300"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      {tabs.map((tab) => {
        const isActive = tab === activeTab;

        return (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`relative z-10 w-full rounded-[8px] px-5 py-1.5 text-[12px] font-semibold transition ${
              isActive ? "text-white" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
