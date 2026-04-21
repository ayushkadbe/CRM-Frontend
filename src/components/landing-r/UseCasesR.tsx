import { Wallet, Briefcase, UserRound } from "lucide-react";

const useCases = [
  {
    icon: Wallet,
    title: "Bootstrapped Founders",
    desc: "Validate offer-market-fit before paying for scale.",
  },
  {
    icon: Briefcase,
    title: "B2B Operators",
    desc: "Turn signal into replies with structured outreach.",
  },
  {
    icon: UserRound,
    title: "Solo Consultants",
    desc: "Build a reliable pipeline without bloated stack costs.",
  },
];

const UseCasesR = () => (
  <section className="section-padding">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Built for Teams That Need Proof Before Spend
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {useCases.map((uc) => (
          <div key={uc.title} className="bg-card rounded-xl p-6 border border-border card-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
              <uc.icon className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-2">{uc.title}</h3>
            <p className="text-sm text-muted-foreground">{uc.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default UseCasesR;
