import { useState } from "react";
import { Target, Send, BarChart3 } from "lucide-react";

const tabs = [
  { id: "strategy", label: "Strategy", icon: Target },
  { id: "campaigns", label: "Campaigns", icon: Send },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const tabContent: Record<
  string,
  {
    title: string;
    bullets: string[];
    blocks: { label: string; rows: string[] }[];
  }
> = {
  strategy: {
    title: "What strategy sets up",
    bullets: [
      "Extract real-time prospect signals",
      "Prioritize 10 high-intent prospects",
      "Define outreach hypothesis before launch",
      "Set validation criteria for replies",
    ],
    blocks: [
      {
        label: "Signals",
        rows: ["Pain-thread matched", "Role + intent aligned", "Recent trigger detected"],
      },
      {
        label: "Prospect Slice",
        rows: ["Top 10 shortlist", "Priority tags applied", "Contact path confirmed"],
      },
      {
        label: "Validation Plan",
        rows: ["Reply benchmark set", "Follow-up logic mapped", "Scale gate defined"],
      },
    ],
  },
  campaigns: {
    title: "What campaigns execute",
    bullets: [
      "Build personalized outreach sequence",
      "Launch LinkedIn + Email together",
      "Trigger follow-ups by behavior",
      "Keep outreach structured, not random",
    ],
    blocks: [
      {
        label: "Sequence",
        rows: ["Day 1 intro email", "Day 3 LinkedIn follow-up", "Day 6 value bump"],
      },
      {
        label: "Channels",
        rows: ["Email live", "LinkedIn live", "Timing synced"],
      },
      {
        label: "Automation",
        rows: ["No-reply follow-up", "Positive-reply pause", "Manual handoff ready"],
      },
    ],
  },
  analytics: {
    title: "What analytics improves",
    bullets: [
      "Track replies + optimize",
      "Measure bounce and positive response rate",
      "Spot messaging patterns that win",
      "Decide what to scale based on proof",
    ],
    blocks: [
      {
        label: "Response Tracking",
        rows: ["Positive replies", "Neutral replies", "No response"],
      },
      {
        label: "Performance",
        rows: ["Bounce trend", "Reply-rate trend", "Follow-up impact"],
      },
      {
        label: "Decisions",
        rows: ["Keep winning copy", "Drop dead segments", "Scale verified flow"],
      },
    ],
  },
};

const ProductOverviewR = () => {
  const [activeTab, setActiveTab] = useState("strategy");
  const active = tabContent[activeTab];

  return (
    <section id="features" className="section-padding">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Validate Fast. Scale With Confidence.
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-emerald-500 text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">{active.title}</h3>
            <ul className="space-y-3">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                    +
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl border border-border aspect-[4/3] overflow-hidden p-5 card-shadow">
            <div className="h-full grid grid-rows-3 gap-3">
              {active.blocks.map((block, idx) => (
                <div key={block.label} className="rounded-xl border border-border p-3 bg-background">
                  <p className="text-xs font-semibold text-foreground mb-2">{block.label}</p>
                  <div className="space-y-2">
                    {block.rows.map((row, rowIdx) => (
                      <div key={row} className="flex items-center gap-2">
                        <div
                          className={`h-2 rounded ${
                            idx === 0
                              ? "bg-emerald-500/35"
                              : idx === 1
                                ? "bg-primary/35"
                                : "bg-success/35"
                          } ${rowIdx === 0 ? "w-full" : rowIdx === 1 ? "w-5/6" : "w-3/4"}`}
                        />
                        <span className="text-[10px] text-muted-foreground">{row}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverviewR;
