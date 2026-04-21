import { Users, Star, Clock, FileText } from "lucide-react";

const stats = [
  { icon: Users, value: "382+", label: "Founders joined" },
  { icon: Star, value: "4.9/5", label: "Average rating" },
  { icon: Clock, value: "10 min", label: "Average capture time" },
  { icon: FileText, value: "10+", label: "Outreach copies per session" },
];

const SocialProof = () => (
  <section className="py-12 border-y border-border">
    <div className="container-narrow">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
            <p className="text-2xl md:text-3xl font-bold gradient-text">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SocialProof;
