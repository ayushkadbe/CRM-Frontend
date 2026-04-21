import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "$15",
    period: "/month",
    desc: "Perfect for founders ready to execute",
    features: ["5 capture sessions/month", "1 Growth Strategy & ICP Profile", "Automated Email",  "Semi Automated Whatsapp & LinkedIn", "Bottleneck & Performance Analytics", "Email, Community & Call support", "1 brand profile"],
    cta: "Start 1-Month Beta",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$75",
    period: "/user/month",
    desc: "For teams ready to scale",
    features: ["7 capture sessions/month", "Automated Email, Linkedin, Whatsapp", "Advanced Account-based analytics", "Priority support", "5 brand profiles", "Team collaboration",],
    cta: "Get Early Access",
    highlighted: true,
    badge: "MOST POPULAR",
  },
  {
    name: "Custom",
    price: "Custom",
    period: "",
    desc: "For agencies and large teams",
    features: ["Everything in Pro", "Unlimited brand profiles", "API access", "Dedicated account manager", "Custom AI training", "White-label option"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const Pricing = () => (
  <section id="pricing" className="section-padding">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Simple Pricing. <span className="gradient-text">Powerful Results</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl p-6 relative ${
              plan.highlighted
                ? "gradient-blue text-primary-foreground shadow-2xl scale-[1.03]"
                : "bg-card border border-border card-shadow"
            }`}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neon text-neon-foreground text-xs font-bold px-3 py-1 rounded-full">
                {plan.badge}
              </div>
            )}
            <h3 className={`font-bold text-lg mb-1 ${plan.highlighted ? "" : "text-foreground"}`}>{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className={`text-4xl font-extrabold ${plan.highlighted ? "" : "text-foreground"}`}>{plan.price}</span>
              <span className={`text-sm ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{plan.period}</span>
            </div>
            <p className={`text-sm mb-6 ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{plan.desc}</p>

            <ul className="space-y-3 mb-6">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlighted ? "" : "text-foreground"}`}>
                  <Check className="h-4 w-4 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              asChild
              className={`w-full rounded-[10px] ${
                plan.highlighted
                  ? "bg-white text-primary hover:bg-white/90"
                  : "gradient-blue border-0 hover:opacity-90"
              }`}
            >
              <a href="#final-cta">{plan.cta}</a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
