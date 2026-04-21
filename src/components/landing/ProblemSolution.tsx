import { XCircle, CheckCircle, Clock, DollarSign, FileX, Mic, Video, FileText, Zap, Gift } from "lucide-react";

const problems = [
  { icon: Video, metric: "0 Campaigns Launched", desc: "You know you should, but never find the time" },
  { icon: Mic, metric: "10+ Growth Ideas", desc: "Full of insights, collecting dust in your notes" },
  { icon: FileX, metric: "100+ Leads Buried", desc: "Hidden in mess that nobody follows up on" },
  { icon: Clock, metric: "18+ hours/week wasted", desc: "Manual run email, LinkedIn, and calls." },
  { icon: DollarSign, metric: "$3,000+/month on tools", desc: "Copy Writer, Consulatns, & 7+ different tools" },
];

const solutions = [
  { icon: Video, metric: "1 Decision Board → Full Strategy", desc: "Root Cause Analysis & Current State Analysis" },
  { icon: Mic, metric: "1 data input → Multi-Channel Scripts", desc: "Consultant AI generates content" },
  { icon: FileText, metric: "1 click → Integrated CRM", desc: "All your leads, sequences, and results in one dashboard" },
  { icon: Zap, metric: "10 minutes to capture", desc: "That's all you need per session" },
  { icon: Gift, metric: "$0 extra tools needed", desc: "Everything included in one platform" },
];

const ProblemSolution = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            You Have the Vision.{" "}
            <span className="gradient-text">You Just Need the Engine to Get It Out.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Problem Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <XCircle className="h-5 w-5 text-destructive" />
              <h3 className="text-lg font-semibold text-destructive">The Outreach Problem</h3>
            </div>
            {problems.map((item) => (
              <div key={item.metric} className="bg-card rounded-xl p-4 border border-destructive/20 card-shadow card-hover">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.metric}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Solution Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="h-5 w-5 text-success" />
              <h3 className="text-lg font-semibold text-success">The Azumary Solution</h3>
            </div>
            {solutions.map((item) => (
              <div key={item.metric} className="bg-card rounded-xl p-4 border border-success/20 card-shadow card-hover">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.metric}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;