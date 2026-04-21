import {
  Building2,
  CheckSquare,
  ChevronDown,
  Filter,
  Globe,
  Linkedin,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

const segmentPills = [
  { label: "Total", value: "4.6M", active: true },
  { label: "Net New", value: "4.6M" },
  { label: "Saved", value: "0" },
];

const filters = [
  "Company",
  "Lookalikes",
  "Account Location",
  "# Employees",
  "Industry & Keywords",
  "Market Segments",
  "SIC and NAICS",
  "AI Filters",
];

const rows = [
  {
    name: "AzuWhat Labs",
    employees: "1.56M",
    industry: "Information Technology & Services",
    keywords: ["android", "search +212", "operations +183"],
    location: "Sunnyvale, California",
  },
  {
    name: "Nimbus Systems",
    employees: "21,000",
    industry: "Cloud Software",
    keywords: ["data", "platform +88", "outbound +57"],
    location: "Bengaluru, India",
  },
  {
    name: "Helios Energy",
    employees: "4,500",
    industry: "Renewables",
    keywords: ["operations +42", "clean tech", "markets +12"],
    location: "Rotterdam, Netherlands",
  },
];

const CompaniesTab = () => {
  return (
    <div className="space-y-4 text-[#E6EAF2]">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[18px] font-semibold">Find companies</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-1 text-xs text-[#A0A7B4]">
            <Plus className="h-4 w-4" /> Import
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-1 text-xs text-[#A0A7B4]">
            Actions <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-2">
        {segmentPills.map((pill) => (
          <button
            key={pill.label}
            className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
              pill.active
                ? "border-[#3B82F6] bg-[#171A21] text-[#E6EAF2]"
                : "border-[#232734] bg-[#171A21] text-[#A0A7B4]"
            }`}
          >
            <span>{pill.label}</span>
            <span className="text-[#6B7280]">{pill.value}</span>
          </button>
        ))}
      </section>

      <section className="flex flex-wrap items-center gap-2 rounded-xl border border-[#232734] bg-[#0F1115] px-3 py-2 text-xs text-[#A0A7B4]">
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-1">
          Default view <ChevronDown className="h-4 w-4" />
        </button>
        <button className="flex items-center gap-2 rounded-lg border border-[#232734] px-3 py-1">
          <Filter className="h-4 w-4" /> Hide filters
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-1">
          <Search className="h-4 w-4" />
          <span className="text-[#6B7280]">Search companies...</span>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-[#2A2F3A] bg-[#2A2F3A] px-3 py-1 text-[#A0A7B4]">
          <Sparkles className="h-4 w-4" /> Research with AI
        </button>
        <button className="rounded-lg border border-[#232734] px-3 py-1">Create workflow</button>
        <button className="rounded-lg border border-[#232734] px-3 py-1">Save search</button>
        <button className="rounded-lg border border-[#232734] px-3 py-1">Sort</button>
        <button className="rounded-lg border border-[#232734] px-3 py-1">Search settings</button>
      </section>

      <section className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-xl border border-[#232734] bg-[#111318] p-4 text-xs text-[#A0A7B4]">
          <div className="space-y-3">
            {filters.map((filter) => (
              <div key={filter} className="flex items-center justify-between rounded-lg border border-[#232734] px-3 py-2">
                <span>{filter}</span>
                <ChevronDown className="h-4 w-4 text-[#6B7280]" />
              </div>
            ))}
          </div>
        </aside>

        <div className="rounded-xl border border-[#232734] bg-[#0F1115]">
          <div className="overflow-x-auto">
            <table className="min-w-[1200px] text-left text-xs text-[#A0A7B4]">
              <thead className="sticky top-0 bg-[#151922] text-[11px] uppercase text-[#6B7280]">
                <tr className="border-b border-[#1F2430]">
                  <th className="px-3 py-3">
                    <CheckSquare className="h-4 w-4 text-[#6B7280]" />
                  </th>
                  <th className="px-3 py-3">Company</th>
                  <th className="px-3 py-3">Actions</th>
                  <th className="px-3 py-3">Links</th>
                  <th className="px-3 py-3 text-right"># Employees</th>
                  <th className="px-3 py-3">Qualify Account AI</th>
                  <th className="px-3 py-3">Industry</th>
                  <th className="px-3 py-3">Keywords</th>
                  <th className="px-3 py-3">Location</th>
                  <th className="px-3 py-3">+ Add Column</th>
                </tr>
              </thead>
              <tbody className="text-sm text-[#E6EAF2]">
                {rows.map((row) => (
                  <tr key={row.name} className="border-b border-[#1F2430] transition hover:bg-[#1A1F28]">
                    <td className="px-3 py-3">
                      <CheckSquare className="h-4 w-4 text-[#6B7280]" />
                    </td>
                    <td className="px-3 py-3 font-medium text-[#E6EAF2]">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#232734]">
                          <Building2 className="h-3 w-3 text-[#A0A7B4]" />
                        </div>
                        {row.name}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <button className="rounded-md border border-[#232734] px-3 py-1 text-xs text-[#A0A7B4]">
                        + Save
                      </button>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2 text-[#A0A7B4]">
                        <Globe className="h-4 w-4" />
                        <Linkedin className="h-4 w-4" />
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-[#E6EAF2]">{row.employees}</td>
                    <td className="px-3 py-3 text-[#6B7280]">Click to run</td>
                    <td className="px-3 py-3">
                      <span className="rounded-full bg-[#2A2F3A] px-2 py-1 text-[11px] text-[#A0A7B4]">
                        {row.industry}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap gap-2">
                        {row.keywords.map((tag) => (
                          <span key={tag} className="rounded-full bg-[#2A2F3A] px-2 py-1 text-[11px] text-[#A0A7B4]">
                            {tag}
                          </span>
                        ))}
                        <span className="rounded-full bg-[#2A2F3A] px-2 py-1 text-[11px] text-[#A0A7B4]">
                          +212
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-[#A0A7B4]">{row.location}</td>
                    <td className="px-3 py-3 text-xs text-[#6B7280]">+ ADD COLUMN</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[#1F2430] px-4 py-3 text-xs text-[#6B7280]">
            <span>1</span>
            <span>1–30 of 4.6M</span>
          </div>
        </div>
      </section>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        ?
      </button>
    </div>
  );
};

export default CompaniesTab;
