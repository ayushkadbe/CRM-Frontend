import { useEffect, useState } from "react";
import { Building2, ChevronDown, Filter, Upload, Users, X } from "lucide-react";

const ListsTab = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [listName, setListName] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-120px)] text-[#E6EAF2]">
      <div className="flex min-h-[calc(100vh-160px)] items-center justify-center px-4 py-12 text-center">
        <div className="mx-auto max-w-[600px] space-y-4">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-[#111827] text-[#3B82F6]">
            <Users className="h-10 w-10" />
          </div>
          <h1 className="text-[18px] font-semibold">Welcome to your lists</h1>
          <p className="mx-auto max-w-[420px] text-sm text-[#A0A7B4]">
            Lists help you organize your prospects and start targeted campaigns with clearer segmentation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              className="flex h-9 items-center gap-2 rounded-lg border border-[#232734] px-4 text-sm text-[#E6EAF2] hover:bg-[#1E222B]"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Users className="h-4 w-4" /> Create a people list
            </button>
            <button
              className="flex h-9 items-center gap-2 rounded-lg border border-[#232734] px-4 text-sm text-[#E6EAF2] hover:bg-[#1E222B]"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Building2 className="h-4 w-4" /> Create a company list
            </button>
          </div>
          <button className="text-xs text-[#6B7280] underline-offset-4 hover:text-[#A0A7B4] hover:underline">
            Learn more about lists
          </button>
        </div>
      </div>

      {isDrawerOpen ? (
        <>
          <button
            className="fixed inset-0 z-30 bg-black/40"
            aria-label="Close create list drawer"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside className="fixed right-0 top-0 z-40 h-full w-full max-w-[400px] border-l border-[#232734] bg-[#171A21] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">New List</h2>
              <button className="text-[#A0A7B4] hover:text-white" onClick={() => setIsDrawerOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#A0A7B4]">List name</label>
                <input
                  className="h-9 w-full rounded-lg border border-[#232734] bg-[#0F1115] px-3 text-sm text-[#E6EAF2] outline-none placeholder:text-[#6B7280]"
                  placeholder="Enter list name"
                  value={listName}
                  onChange={(event) => setListName(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#A0A7B4]">List target</label>
                <button className="flex h-9 w-full items-center justify-between rounded-lg border border-[#232734] bg-[#0F1115] px-3 text-sm text-[#E6EAF2]">
                  People <ChevronDown className="h-4 w-4 text-[#6B7280]" />
                </button>
              </div>
            </div>

            <div className="my-5 h-px w-full bg-[#1F2430]" />

            <div className="space-y-3 text-sm">
              <p className="text-xs font-semibold text-[#A0A7B4]">Add record from</p>
              <button className="flex w-full items-center gap-2 rounded-lg border border-[#232734] px-3 py-2 text-sm text-[#E6EAF2] hover:bg-[#1E222B]">
                <Filter className="h-4 w-4 text-[#A0A7B4]" /> Select filters
              </button>
              <button className="flex w-full items-center gap-2 rounded-lg border border-[#232734] px-3 py-2 text-sm text-[#E6EAF2] hover:bg-[#1E222B]">
                <Upload className="h-4 w-4 text-[#A0A7B4]" /> Upload CSV
              </button>
            </div>

            <div className="mt-auto flex items-center justify-end gap-2 pt-6 text-sm">
              <button className="rounded-lg px-3 py-2 text-[#A0A7B4] hover:bg-[#1E222B]">Cancel</button>
              <button
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  listName.trim()
                    ? "bg-[#E7FF6A] text-black hover:bg-[#D4F94D]"
                    : "bg-[#2A2F3A] text-[#6B7280]"
                }`}
                disabled={!listName.trim()}
              >
                Create
              </button>
            </div>
          </aside>
        </>
      ) : null}
    </div>
  );
};

export default ListsTab;
