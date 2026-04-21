import { Briefcase, Users, Building2 } from "lucide-react";

const useCases = [
  {
    icon: Briefcase,
    title: "Founders & CEOs",
    desc: "Build thought leadership without sacrificing time running your company.",
    bullets: ["10 min/week capture time", "Position as industry expert", "Attract leads, business, investors & talent"],
  },
  {
    icon: Users,
    title: "Executives & Leaders",
    desc: "Share your insights at scale and build your professional brand.",
    bullets: ["Grow Newsletter Subscribers", "Establish authority in your space", "Drive business opportunities"],
  },
  {
    icon: Building2,
    title: "Agencies & Teams",
    desc: "Manage multiple client brands from a single powerful platform.",
    bullets: ["White-label outreach", "Team collaboration tools", "Scale without extra hires"],
  },
];

const UseCases = () => (
  <section className="section-padding">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Built for <span className="gradient-text">Busy Professionals</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {useCases.map((uc) => (
          <div key={uc.title} className="bg-card rounded-xl p-6 border border-border card-shadow card-hover">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <uc.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-2">{uc.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{uc.desc}</p>
            <ul className="space-y-2">
              {uc.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default UseCases;