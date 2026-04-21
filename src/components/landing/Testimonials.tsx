import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "I didn't gave me another strategy deck, But a runnable execution blueprint with ICP, content, timing, and channels wired together in single tool. I launched my first email + call campaign the same day.",
    name: "",
    title: "CEO, HR Tech Firm",
    outcome: "Saved 18 Hrs per week",
    avatar: "CH",
  },
  {
    quote: "I gave some data and a few links. Azumary converted that into an end-to-end outreach workflow which is data driven and integrated in same tool.",
    name: "",
    title: "Founder, Mobile App Solutions Firm",
    outcome: "Replaced $1000/month agency services",
    avatar: "FC",
  },
  {
    quote: "The biggest value wasn’t copy or automation, it was the execution intelligence. After every run, I could see exactly where leads dropped and what to fix before the next campaign.",
    name: "",
    title: "Marketing Head, VideoGen Platform",
    outcome: "Replaced 7 tools",
    avatar: "MH",
  },
];

const Testimonials = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Trusted by Founders Who <span className="gradient-text">Ship</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-card rounded-xl p-6 border border-border card-shadow">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">"{t.quote}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-blue flex items-center justify-center text-primary-foreground text-sm font-bold">
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.title}</p>
              </div>
            </div>
            <div className="mt-4 inline-block bg-success/10 text-success text-xs font-semibold px-3 py-1 rounded-full">
              {t.outcome}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
