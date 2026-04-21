import {
  Activity,
  CheckSquare,
  ChevronDown,
  ClipboardList,
  Database,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  Sparkles,
} from "lucide-react";

const tabs = [
  { label: "Data health center", active: true },
  { label: "CRM", badge: "New" },
  { label: "CSV" },
  { label: "Job change alerts" },
  { label: "Form enrichment" },
];

const benefits = [
  {
    icon: Sparkles,
    title: "Discover enrichable data",
    description: "See job changes, missing emails, and fields ready to improve.",
  },
  {
    icon: Layers,
    title: "Detect and merge duplicates",
    description: "Keep your records clean and reduce duplicate accounts.",
  },
  {
    icon: ClipboardList,
    title: "Track enrichment activities",
    description: "Monitor enrichment job performance and completion rates.",
  },
];

const DataEnrichmentTab = () => {
  return (
    <div className="relative space-y-8 text-[#E6EAF2]">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold">Data enrichment</h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                className={`flex items-center gap-2 border-b-2 pb-1 ${
                  tab.active
                    ? "border-[#E6EAF2] text-[#E6EAF2]"
                    : "border-transparent text-[#A0A7B4] hover:text-white"
                }`}
              >
                {tab.label}
                {tab.badge ? (
                  <span className="rounded-full bg-[#1F3D2B] px-2 py-[2px] text-[10px] font-semibold text-[#4ADE80]">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button className="rounded-lg border border-[#232734] bg-[#171A21] px-3 py-2 text-xs text-[#A0A7B4]">
            View scheduled jobs
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-[#E7FF6A] px-3 py-2 text-xs font-semibold text-black">
            Automate Enrichment <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="mx-auto flex max-w-[720px] flex-col items-center gap-4 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-[#171A21]">
          <div className="grid gap-2">
            <div className="flex items-center justify-center gap-2">
              <Database className="h-6 w-6 text-[#93C5FD]" />
              <FileSpreadsheet className="h-6 w-6 text-[#FCD34D]" />
            </div>
            <div className="flex items-center justify-center gap-2">
              <Activity className="h-6 w-6 text-[#FCA5A5]" />
              <CheckSquare className="h-6 w-6 text-[#A7F3D0]" />
            </div>
          </div>
        </div>
        <h2 className="text-[18px] font-semibold">Build your data health center dashboard</h2>
        <p className="max-w-[520px] text-sm text-[#A0A7B4]">
          Save contacts on the People page or connect your CRM to unlock powerful insights and track enrichment
          health.
        </p>

        <div className="flex items-center gap-2 text-xs text-[#6B7280]">
          Works with
          <span className="flex items-center gap-2 text-sm text-[#E6EAF2]">
            <span className="rounded-full bg-[#F97316] px-2 py-1 text-[10px] font-semibold text-white">
              HubSpot
            </span>
            <span className="rounded-full bg-[#0EA5E9] px-2 py-1 text-[10px] font-semibold text-white">
              Salesforce
            </span>
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-4 py-2 text-sm text-[#A0A7B4]">
            Connect CRM <ChevronDown className="h-4 w-4" />
          </button>
          <button className="rounded-lg bg-[#E7FF6A] px-4 py-2 text-sm font-semibold text-black">
            Save contacts
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] text-center">
        <h3 className="text-base font-semibold">Key benefits</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="space-y-3 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#171A21]">
                <benefit.icon className="h-7 w-7 text-[#E7FF6A]" />
              </div>
              <h4 className="text-sm font-semibold">{benefit.title}</h4>
              <p className="text-xs text-[#A0A7B4]">{benefit.description}</p>
            </div>
          ))}
        </div>
        <button className="mt-6 rounded-lg border border-[#232734] bg-[#171A21] px-4 py-2 text-sm text-[#A0A7B4]">
          Learn more
        </button>
      </section>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        <HelpCircle className="h-5 w-5" />
      </button>
    </div>
  );
};

export default DataEnrichmentTab;
