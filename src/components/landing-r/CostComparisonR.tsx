import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const azumaryTools = [
  "Signal + prospect validation",
  "Multichannel outreach launch",
  "Response tracking + optimization",
  "Single workflow from lead to reply",
];

const validationStack = [
  { name: "AzuWhat", cost: "$99" },
  { name: "Instantly", cost: "$97" },
  { name: "Validation Tool", cost: "$49" },
  { name: "LinkedIn Tool", cost: "$59" },
];

const CostComparisonR = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Why Buy 3 Tools When You&apos;re Still Validating?
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <div className="bg-card rounded-2xl p-6 border-2 border-emerald-500 card-shadow">
          <div className="text-center mb-6">
            <h3 className="font-bold text-lg text-foreground">Azumary</h3>
            <p className="text-4xl font-extrabold text-emerald-600 mt-1">$29+</p>
            <p className="text-sm text-muted-foreground">/month while validating</p>
          </div>
          <ul className="space-y-3">
            {azumaryTools.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="h-4 w-4 text-success shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <Button asChild className="bg-emerald-500 border-0 hover:bg-emerald-600 rounded-[10px] text-white">
              <a href="#final-cta">Validate Before You Scale -&gt;</a>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border card-shadow">
          <div className="text-center mb-6">
            <h3 className="font-bold text-lg text-foreground">DIY Validation Stack</h3>
            <p className="text-4xl font-extrabold text-destructive mt-1">$250+</p>
            <p className="text-sm text-muted-foreground">/month with fragmented workflows</p>
          </div>
          <ul className="space-y-3">
            {validationStack.map((t) => (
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
            <p className="text-sm text-destructive font-semibold">Total cost before proof of reply quality</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CostComparisonR;
