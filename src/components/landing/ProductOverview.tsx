import { useState } from "react";
import { Target, Lightbulb, Clapperboard, Send, CalendarDays, BarChart3 } from "lucide-react";

const tabs = [
  {
    id: "strategy",
    label: "Strategy",
    icon: Target,
    title: "Outreach Strategy That Actually Works",
    bullets: [
      "AI analyzes your audience to create hyper-specific intent ICP baskets.",
      "Personalize content for email, LinkedIn and Call.",
      "Built and Automated with consulting frameworks and your data",
      "Bottleneck analysis and recommendation included in post campaign report",
    ],
  },
  {
    id: "ideas",
    label: "Ideas",
    icon: Lightbulb,
    title: "Never Run Out of Ideas",
    bullets: [
      "AI-generated outreach ideas based on trending topics in your niche",
      "Transform one idea into 10+ outreach variations",
      "Outreach calendar pre-filled with engaging post concepts",
      "Validated against engagement data from top performers",
    ],
  },
  {
    id: "studio",
    label: "Studio",
    icon: Clapperboard,
    title: "Professional Outreach Studio",
    bullets: [
      "Provide context data → AI transforms into polished outreach",
      "Auto-generate subject lines, hooks, content and CTAs",
      "Brand-consistent templates applied automatically",
      "Edit and customize with simple drag-and-drop tools",
    ],
  },
  {
    id: "posts",
    label: "Content Copy",
    icon: Send,
    title: "Reachout Everywhere at Once",
    bullets: [
      "One-click outreach to Email, integrated with Linkedin and Calling",
      "Platform-optimized formatting for each content",
      "Auto-resize content per platform specs",
      "Preview exactly how your content looks before reachout",
    ],
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: CalendarDays,
    title: "Smart Outreach Calendar",
    bullets: [
      "Visual drag-and-drop calendar for all your outreach",
      "AI suggests optimal posting times for maximum reach",
      "Automated scheduling with queue management",
      "Team collaboration with approval workflows",
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    title: "Actionable Analytics Dashboard",
    bullets: [
      "Track engagement, reach, and growth in single crm dashboard",
      "AI-powered insights on what outreach performs best",
      "ROI tracking to measure outreach impact on business goals",
      "Weekly performance reports delivered to your inbox",
    ],
  },
];

const ProductOverview = () => {
  const [activeTab, setActiveTab] = useState("strategy");
  const active = tabs.find((t) => t.id === activeTab)!;
  const renderPreview = () => {
    if (active.id === "strategy") {
      return (
        <div className="w-full h-full p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-primary">ICP Segments</span>
            <span className="text-xs text-muted-foreground">High Intent</span>
          </div>
          <div className="space-y-3">
            <div className="h-8 rounded-lg bg-primary/20 w-full" />
            <div className="h-8 rounded-lg bg-primary/30 w-5/6" />
            <div className="h-8 rounded-lg bg-primary/40 w-2/3" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-14 rounded-lg bg-card border border-border" />
            <div className="h-14 rounded-lg bg-card border border-border" />
            <div className="h-14 rounded-lg bg-card border border-border" />
          </div>
        </div>
      );
    }

    if (active.id === "ideas") {
      return (
        <div className="w-full h-full p-6">
          <div className="grid grid-cols-2 gap-3">
            {["Hot take", "Story hook", "Case study", "Contrarian", "Listicle", "CTA test"].map((item) => (
              <div key={item} className="rounded-xl bg-card border border-border p-3">
                <div className="h-2.5 w-16 rounded-full bg-primary/40 mb-2" />
                <p className="text-xs text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active.id === "studio") {
      return (
        <div className="w-full h-full p-4">
          <div className="h-full rounded-xl border border-border bg-card grid grid-cols-12 overflow-hidden">
            <div className="col-span-3 bg-muted/70 p-2 space-y-2">
              <div className="h-6 rounded bg-background border border-border" />
              <div className="h-6 rounded bg-background border border-border" />
              <div className="h-6 rounded bg-background border border-border" />
            </div>
            <div className="col-span-9 p-3 space-y-2">
              <div className="h-4 w-1/2 rounded bg-primary/20" />
              <div className="h-3 w-full rounded bg-muted" />
              <div className="h-3 w-5/6 rounded bg-muted" />
              <div className="h-3 w-4/6 rounded bg-muted" />
              <div className="pt-2 grid grid-cols-2 gap-2">
                <div className="h-16 rounded-lg bg-muted/70" />
                <div className="h-16 rounded-lg bg-primary/15 border border-primary/20" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (active.id === "posts") {
      return (
        <div className="w-full h-full p-5 grid grid-cols-3 gap-3">
          {["Email", "LinkedIn", "Call"].map((channel, idx) => (
            <div key={channel} className="rounded-xl border border-border bg-card p-3 flex flex-col justify-between">
              <p className="text-xs font-semibold text-foreground">{channel}</p>
              <div className="space-y-1.5 mt-2">
                <div className={`h-2 rounded ${idx === 1 ? "bg-primary/40" : "bg-muted"}`} />
                <div className="h-2 rounded bg-muted" />
                <div className="h-2 rounded bg-muted w-4/5" />
              </div>
              <div className="mt-3 h-5 rounded-full bg-primary/20" />
            </div>
          ))}
        </div>
      );
    }

    if (active.id === "calendar") {
      return (
        <div className="w-full h-full p-5">
          <div className="h-full rounded-xl border border-border bg-card p-3">
            <div className="flex justify-between items-center mb-3">
              <div className="h-3 w-20 rounded bg-primary/30" />
              <div className="h-3 w-10 rounded bg-muted" />
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 35 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-7 rounded ${i === 9 || i === 14 || i === 22 ? "bg-primary/30 border border-primary/40" : "bg-muted/80"}`}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full p-6">
        <div className="h-full rounded-xl border border-border bg-card p-4">
          <div className="grid grid-cols-12 gap-2 items-end h-2/3">
            <div className="col-span-2 h-10 bg-primary/20 rounded-t" />
            <div className="col-span-2 h-16 bg-primary/35 rounded-t" />
            <div className="col-span-2 h-12 bg-primary/25 rounded-t" />
            <div className="col-span-2 h-20 bg-primary/45 rounded-t" />
            <div className="col-span-2 h-14 bg-primary/30 rounded-t" />
            <div className="col-span-2 h-24 bg-primary/50 rounded-t" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-2 rounded bg-muted" />
            <div className="h-2 rounded bg-muted" />
            <div className="h-2 rounded bg-muted" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="features" className="section-padding">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Much more than just a outreach tool
          </h2>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "gradient-blue text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Outreach */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">{active.title}</h3>
            <ul className="space-y-3">
              {active.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-5 h-5 rounded-full gradient-blue flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0 mt-0.5">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-muted rounded-2xl border border-border aspect-[4/3] overflow-hidden">
            {renderPreview()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverview;
