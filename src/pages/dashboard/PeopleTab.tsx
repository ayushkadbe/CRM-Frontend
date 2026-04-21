import {
  Building2,
  CheckSquare,
  ChevronDown,
  Filter,
  List,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

const filterSections = [
  "Lists",
  "Persona",
  "Email Status",
  "Job Titles",
  "People Lookalike",
  "Company",
  "Company Lookalike",
  "Education",
];

const tableRows = [
  {
    name: "Ayush Verma",
    title: "Founder & CEO",
    company: "Azumary",
    email: "Access email",
    phone: "Access mobile",
    location: "Rotterdam, Netherlands",
    industry: ["AI Automation"],
    keywords: ["Outbound", "B2B", "Growth"],
    score: "A",
  },
  {
    name: "Priya Shah",
    title: "Head of Growth",
    company: "AzuWhat Labs",
    email: "Access email",
    phone: "Access mobile",
    location: "San Francisco, CA",
    industry: ["SaaS", "Sales Ops"],
    keywords: ["Lifecycle", "Revenue"],
    score: "B+",
  },
  {
    name: "Arjun Rao",
    title: "VP Sales",
    company: "Nimbus",
    email: "Access email",
    phone: "Access mobile",
    location: "Austin, TX",
    industry: ["Fintech"],
    keywords: ["Outbound", "Hiring", "AI"],
    score: "A-",
  },
];

const PeopleTab = () => {
  return (
    <div className="space-y-4 text-[#E6EAF2]">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[18px] font-semibold">Find people</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-1 text-xs text-[#A0A7B4]">
            <Plus className="h-4 w-4" /> Import
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3 py-1 text-xs text-[#A0A7B4]">
            Actions <ChevronDown className="h-4 w-4" />
          </button>
        </div>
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
          <span className="text-[#6B7280]">Search people...</span>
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
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#2A2F3A] px-3 py-1 text-[11px] text-[#A0A7B4]">founder ×1</span>
            <span className="rounded-full bg-[#2A2F3A] px-3 py-1 text-[11px] text-[#A0A7B4]">saas ×2</span>
          </div>
          <div className="space-y-3">
            {filterSections.map((section) => (
              <div key={section} className="flex items-center justify-between rounded-lg border border-[#232734] px-3 py-2">
                <span>{section}</span>
                <ChevronDown className="h-4 w-4 text-[#6B7280]" />
              </div>
            ))}
          </div>
        </aside>

        <div className="rounded-xl border border-[#232734] bg-[#0F1115]">
          <div className="overflow-x-auto">
            <table className="min-w-[1400px] text-left text-xs text-[#A0A7B4]">
              <thead className="sticky top-0 bg-[#151922] text-[11px] uppercase text-[#6B7280]">
                <tr className="border-b border-[#1F2430]">
                  <th className="px-3 py-3">
                    <CheckSquare className="h-4 w-4 text-[#6B7280]" />
                  </th>
                  <th className="px-3 py-3">Name</th>
                  <th className="px-3 py-3">Title</th>
                  <th className="px-3 py-3">Company</th>
                  <th className="px-3 py-3">Emails</th>
                  <th className="px-3 py-3">Phone</th>
                  <th className="px-3 py-3">Quality / Contact</th>
                  <th className="px-3 py-3">Company Qualify AI</th>
                  <th className="px-3 py-3">Actions</th>
                  <th className="px-3 py-3">Lists</th>
                  <th className="px-3 py-3">Score</th>
                  <th className="px-3 py-3">Location</th>
                  <th className="px-3 py-3">Industry</th>
                  <th className="px-3 py-3">Keywords</th>
                </tr>
              </thead>
              <tbody className="text-sm text-[#E6EAF2]">
                {tableRows.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-[#1F2430] transition hover:bg-[#1A1F28]"
                  >
                    <td className="px-3 py-3">
                      <CheckSquare className="h-4 w-4 text-[#6B7280]" />
                    </td>
                    <td className="px-3 py-3 font-semibold text-[#E6EAF2]">{row.name}</td>
                    <td className="px-3 py-3 text-[#A0A7B4]">{row.title}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#232734]">
                          <Building2 className="h-3 w-3 text-[#A0A7B4]" />
                        </div>
                        <span className="text-[#E6EAF2]">{row.company}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-2 rounded-md bg-[#1E2A22] px-2 py-1 text-xs text-[#22C55E]">
                        <CheckSquare className="h-3 w-3" /> {row.email}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-2 rounded-md bg-[#1E2A22] px-2 py-1 text-xs text-[#22C55E]">
                        <CheckSquare className="h-3 w-3" /> {row.phone}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[#6B7280]">Click to run</td>
                    <td className="px-3 py-3 text-[#6B7280]">Click to run</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2 text-[#A0A7B4]">
                        <Play className="h-4 w-4" />
                        <List className="h-4 w-4" />
                        <Plus className="h-4 w-4" />
                        <MoreHorizontal className="h-4 w-4" />
                      </div>
                    </td>
                    <td className="px-3 py-3 text-[#A0A7B4]">—</td>
                    <td className="px-3 py-3 text-[#A0A7B4]">{row.score}</td>
                    <td className="px-3 py-3 text-[#A0A7B4]">{row.location}</td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap gap-2">
                        {row.industry.map((tag) => (
                          <span key={tag} className="rounded-full bg-[#2A2F3A] px-2 py-1 text-[11px] text-[#A0A7B4]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap gap-2">
                        {row.keywords.map((tag) => (
                          <span key={tag} className="rounded-full bg-[#2A2F3A] px-2 py-1 text-[11px] text-[#A0A7B4]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[#1F2430] px-4 py-3 text-xs text-[#6B7280]">
            <span>1</span>
            <span>1–30 of 2.1M</span>
          </div>
        </div>
      </section>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        ?
      </button>
    </div>
  );
};

export default PeopleTab;
