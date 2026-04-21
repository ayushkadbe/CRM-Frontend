import { ArrowUpDown, ChevronDown, Filter, HelpCircle, Plus, Search, Settings, Sparkles } from "lucide-react";

const CompaniesSavedTab = () => {
  return (
    <div className="relative space-y-6 text-[#E6EAF2]">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold">Companies</h1>
          <p className="text-sm text-[#A0A7B4]">0 records</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button className="rounded-lg border border-[#232734] bg-[#171A21] px-3 py-2 text-xs text-[#A0A7B4]">
            Import
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-[#E7FF6A] px-3 py-2 text-xs font-semibold text-black">
            <Plus className="h-4 w-4" /> Create company
          </button>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-2 text-xs text-[#A0A7B4]">
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          My saved companies <ChevronDown className="h-4 w-4" />
        </button>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <Filter className="h-4 w-4" /> Show Filters (1)
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-2">
          <Search className="h-4 w-4" />
          <span className="text-[#6B7280]">Search companies</span>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#6B8CFF] to-[#B784F7] px-3 py-2 text-xs text-white">
          <Sparkles className="h-4 w-4" /> Research with AI
        </button>
        <button className="rounded-lg border border-[#232734] px-3 py-2">Create workflow</button>
        <button className="rounded-lg border border-[#232734] px-3 py-2">Save as new view</button>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <ArrowUpDown className="h-4 w-4" /> Sort
        </button>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2">
          <Settings className="h-4 w-4" /> View options
        </button>
      </section>

      <section className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-[#232734] bg-[#0F1115] px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#232734] text-[#6B7280]">
          <Search className="h-8 w-8" />
        </div>
        <p className="max-w-[420px] text-sm text-[#A0A7B4]">
          Try adjusting your search or filters to find what you&apos;re looking for.
        </p>
        <button className="rounded-lg border border-[#232734] px-4 py-2 text-sm text-[#A0A7B4] hover:bg-[#1E222B]">
          Reset filters
        </button>
      </section>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        <HelpCircle className="h-5 w-5" />
      </button>
    </div>
  );
};

export default CompaniesSavedTab;
