import { ArrowUpDown, Filter, HelpCircle, Plus, Search, Settings } from "lucide-react";

const tabs = [
  { label: "All tasks (0)", active: true },
  { label: "Call tasks (0)" },
  { label: "Email tasks (0)" },
  { label: "LinkedIn tasks (0)" },
  { label: "Overdue tasks" },
  { label: "All your tasks" },
  { label: "Views" },
];

const TasksTab = () => {
  return (
    <div className="relative space-y-6 text-[#E6EAF2]">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[20px] font-semibold">Tasks</h1>
        <button className="flex items-center gap-2 rounded-lg bg-[#E7FF6A] px-4 py-2 text-sm font-semibold text-black">
          <Plus className="h-4 w-4" /> Create task
        </button>
      </section>

      <section className="flex flex-wrap items-center gap-4 text-sm">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            className={`border-b-2 pb-2 ${
              tab.active
                ? "border-[#E6EAF2] text-[#E6EAF2]"
                : "border-transparent text-[#A0A7B4] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      <section className="flex flex-wrap items-center gap-3 text-xs text-[#A0A7B4]">
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <Filter className="h-4 w-4" /> Show Filters (1)
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-2">
          <Search className="h-4 w-4" />
          <span className="text-[#6B7280]">Search tasks</span>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <ArrowUpDown className="h-4 w-4" /> Sort
        </button>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <Settings className="h-4 w-4" /> View options
        </button>
      </section>

      <section className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-[#232734] bg-[#0F1115] px-4 text-center">
        <div className="rounded-3xl border border-[#232734] bg-[#171A21] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
          <div className="space-y-2 text-left text-xs text-[#A0A7B4]">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded border border-[#232734]" />
              <span>Schedule demo follow-up</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded border border-[#232734]" />
              <span>Complete task</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded border border-[#232734]" />
              <span>Prepare LinkedIn outreach</span>
            </div>
          </div>
        </div>
        <h2 className="text-[16px] font-semibold">You have no assigned tasks</h2>
        <button className="text-xs text-[#6B7280] underline-offset-4 hover:text-[#A0A7B4] hover:underline">
          Learn more about tasks
        </button>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button className="rounded-lg border border-[#232734] px-4 py-2 text-sm text-[#A0A7B4] hover:bg-[#1E222B]">
            View all team tasks
          </button>
          <button className="rounded-lg bg-[#E7FF6A] px-4 py-2 text-sm font-semibold text-black">
            New task
          </button>
        </div>
      </section>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        <HelpCircle className="h-5 w-5" />
      </button>
    </div>
  );
};

export default TasksTab;
