import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const problems = [
  "Buy 1,000 scraped emails",
  "40% bounce rate",
  "Generic templates",
  "No feedback loop",
  "Burn $200+ on tool stack",
];

const solutions = [
  "Start with 10 high-signal prospects",
  "Validate messaging first",
  "Structured multichannel sequence",
  "Built-in response tracking",
  "Single tool workflow",
];

const ProblemSolutionR = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Save $200+ Before Your Next Outreach Campaign
          </h2>
          <p className="text-muted-foreground mt-2">Replace random volume with a 10-lead validation loop.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <XCircle className="h-5 w-5 text-destructive" />
              <h3 className="text-lg font-semibold text-destructive">What Usually Happens</h3>
            </div>
            {problems.map((item) => (
              <div key={item} className="bg-card rounded-xl p-4 border border-destructive/20 card-shadow">
                <p className="font-semibold text-foreground">{item}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="h-5 w-5 text-success" />
              <h3 className="text-lg font-semibold text-success">What Actually Works</h3>
            </div>
            {solutions.map((item) => (
              <div key={item} className="bg-card rounded-xl p-4 border border-success/20 card-shadow">
                <p className="font-semibold text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button asChild className="bg-emerald-500 border-0 hover:bg-emerald-600 rounded-[10px] text-white px-6">
            <a href="#final-cta">Validate Before You Scale -&gt;</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionR;
