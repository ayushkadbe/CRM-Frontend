import { Check, X } from "lucide-react";

const cfTools = [
  "Strategist",
  "Contact Database",
  "AI Content Generation",
  "Campaign Scheduling",
  "Analytics Dashboard",
  "Brand Customization",
];

const diyTools = [
  { name: "Outreach strategist", cost: "$250/hr" },
  { name: "Contact Database tool", cost: "$49/mo" },
  { name: "AI writing tool", cost: "$49/mo" },
  { name: "Scheduling tool", cost: "$25/mo" },
  { name: "Analytics platform", cost: "$50/mo" },
  { name: "Design tool", cost: "$60/mo" },
];

const CostComparison = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Why Pay More for <span className="gradient-text">Multiple Tools & Consultants?</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {/* Azumary */}
        <div className="bg-card rounded-2xl p-6 border-2 border-primary card-shadow">
          <div className="text-center mb-6">
            <h3 className="font-bold text-lg text-foreground">Azumary</h3>
            <p className="text-4xl font-extrabold text-primary mt-1">$15</p>
            <p className="text-sm text-muted-foreground">/month — everything included</p>
          </div>
          <ul className="space-y-3">
            {cfTools.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="h-4 w-4 text-success shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* DIY */}
        <div className="bg-card rounded-2xl p-6 border border-border card-shadow">
          <div className="text-center mb-6">
            <h3 className="font-bold text-lg text-foreground">DIY Approach</h3>
            <p className="text-4xl font-extrabold text-destructive mt-1">$483</p>
            <p className="text-sm text-muted-foreground">/month — 6+ separate tools</p>
          </div>
          <ul className="space-y-3">
            {diyTools.map((t) => (
              <li key={t.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-foreground">
                  <X className="h-4 w-4 text-destructive shrink-0" />
                  {t.name}
                </span>
                <span className="text-destructive font-semibold">{t.cost}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-border text-center">
            <p className="text-sm text-destructive font-semibold">Waste $5,796/year + Hours of Integration & Meetings</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CostComparison;