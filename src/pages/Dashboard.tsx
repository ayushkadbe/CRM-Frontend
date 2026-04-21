import { Suspense, lazy, useMemo, useState } from "react";
import { Bolt, ChevronDown, Search, Sparkles, UserCircle2 } from "lucide-react";

const HomeTab = lazy(() => import("./dashboard/HomeTab"));
const AIAssistantTab = lazy(() => import("./dashboard/AIAssistantTab"));
const PeopleTab = lazy(() => import("./dashboard/PeopleTab"));
const CompaniesTab = lazy(() => import("./dashboard/CompaniesTab"));
const ListsTab = lazy(() => import("./dashboard/ListsTab"));
const DataEnrichmentTab = lazy(() => import("./dashboard/DataEnrichmentTab"));
const TasksTab = lazy(() => import("./dashboard/TasksTab"));
const PeopleSavedTab = lazy(() => import("./dashboard/PeopleSavedTab"));
const CompaniesSavedTab = lazy(() => import("./dashboard/CompaniesSavedTab"));

const sidebarGroups = [
  {
    title: "Home",
    items: [
      { id: "home", label: "Home" },
      { id: "ai-assistant", label: "AI Assistant", badge: "New" },
    ],
  },
  {
    title: "Prospect & Enrich",
    items: [
      { id: "people", label: "People" },
      { id: "companies", label: "Companies" },
      { id: "lists", label: "Lists" },
      { id: "data-enrichment", label: "Data enrichment" },
    ],
  },
  {
    title: "Engage",
    items: [
      { id: "win-deals", label: "Win deals" },
      { id: "tools-automation", label: "Tools and automation" },
    ],
  },
  {
    title: "Inbound",
    items: [
      { id: "website-visitors", label: "Website visitors", badge: "New" },
      { id: "forms", label: "Forms" },
    ],
  },
  {
    title: "Saved records",
    items: [
      { id: "people-saved", label: "People" },
      { id: "companies-saved", label: "Companies" },
    ],
  },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("home");

  const activeLabel = useMemo(() => {
    for (const group of sidebarGroups) {
      const match = group.items.find((item) => item.id === activeTab);
      if (match) return match.label;
    }
    return "View";
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#E6EAF2]">
      <div className="flex">
        <aside className="fixed left-0 top-0 hidden h-screen w-[240px] flex-col overflow-y-auto border-r border-[#1F2430] bg-[#111318] px-4 py-4 md:flex">
          <div className="mb-5 flex items-center gap-2 px-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-white">AzuWhat</span>
          </div>

          <div className="space-y-5">
            {sidebarGroups.map((group) => (
              <div key={group.title} className="space-y-2">
                <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex h-9 items-center justify-between rounded-lg px-3 text-sm transition ${
                        activeTab === item.id ? "bg-[#2A2F3A] text-white" : "text-[#A0A7B4] hover:bg-[#1E222B]"
                      }`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveTab(item.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setActiveTab(item.id);
                        }
                      }}
                    >
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span className="rounded-full bg-[#2A2F3A] px-2 py-[2px] text-[10px] font-semibold text-[#E6EAF2]">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button className="mt-6 h-9 w-full rounded-lg bg-[#E7FF6A] text-sm font-semibold text-black transition hover:bg-[#D4F94D]">
            Upgrade
          </button>

          <div className="mt-auto space-y-3 rounded-xl border border-[#1F2430] bg-[#171A21] p-3 text-xs text-[#A0A7B4]">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-[#6B7280]">
              <span>Onboarding hub</span>
              <span>0% Completed</span>
            </div>
            <div className="h-1 w-full rounded-full bg-[#1F2430]">
              <div className="h-1 w-[8%] rounded-full bg-[#E7FF6A]" />
            </div>
            <div className="flex items-center gap-2">
              <UserCircle2 className="h-4 w-4 text-[#6B7280]" />
              <span>Admin settings</span>
            </div>
          </div>
        </aside>

        <div className="flex w-full flex-col md:pl-[240px]">
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#1F2430] bg-[#0F1115] px-4 md:px-6">
            <div className="flex items-center gap-3 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-2 text-sm text-[#A0A7B4] md:w-[420px]">
              <Search className="h-4 w-4" />
              <span className="flex-1">Search across AzuWhat...</span>
              <span className="rounded-md border border-[#232734] px-2 py-[2px] text-[11px] text-[#6B7280]">
                Ctrl K
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#A0A7B4]">
              <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2 text-sm text-[#E6EAF2] hover:bg-[#1E222B]">
                <Bolt className="h-4 w-4 text-[#E7FF6A]" />
                AI Assistant
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-2 hover:bg-[#1E222B]">
                Getting started <ChevronDown className="h-4 w-4" />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2A2F3A] text-sm font-semibold text-white">
                AK
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 md:px-6">
            <Suspense
              fallback={
                <section className="rounded-xl border border-[#232734] bg-[#171A21] p-10 text-center text-sm text-[#A0A7B4]">
                  Loading view...
                </section>
              }
            >
              {activeTab === "home" ? (
                <HomeTab />
              ) : activeTab === "ai-assistant" ? (
                <AIAssistantTab />
              ) : activeTab === "people" ? (
                <PeopleTab />
              ) : activeTab === "companies" ? (
                <CompaniesTab />
              ) : activeTab === "lists" ? (
                <ListsTab />
              ) : activeTab === "data-enrichment" ? (
                <DataEnrichmentTab />
              ) : activeTab === "tasks" ? (
                <TasksTab />
              ) : activeTab === "people-saved" ? (
                <PeopleSavedTab />
              ) : activeTab === "companies-saved" ? (
                <CompaniesSavedTab />
              ) : (
                <section className="rounded-xl border border-[#232734] bg-[#171A21] p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F2430]">
                    <Sparkles className="h-6 w-6 text-[#E7FF6A]" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold">{activeLabel}</h2>
                  <p className="mt-2 text-sm text-[#A0A7B4]">
                    This view will match the {activeLabel} screenshot once you share the visual analysis.
                  </p>
                </section>
              )}
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
