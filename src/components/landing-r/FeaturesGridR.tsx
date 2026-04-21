const cards = [
  {
    title: "Signal Detection",
    caption: "Find reply intent before launch.",
    rows: ["Pain keyword match", "Recent trigger", "Role relevance"],
  },
  {
    title: "CRM Sync",
    caption: "Keep lead status in one place.",
    rows: ["New lead", "In sequence", "Replied"],
  },
  {
    title: "Auto Followups",
    caption: "Send followups based on behavior.",
    rows: ["No reply - Day 3", "Viewed - Day 5", "Clicked - Day 7"],
  },
  {
    title: "Response Analytics",
    caption: "See what copy gets real replies.",
    rows: ["Reply rate", "Positive intent", "Bounce trend"],
  },
  {
    title: "Multichannel Launch",
    caption: "Email + LinkedIn in one sequence.",
    rows: ["Email step 1", "LinkedIn step 2", "Email step 3"],
  },
  {
    title: "Campaign Dashboard",
    caption: "Monitor pipeline from one view.",
    rows: ["Lead list", "Campaign status", "Conversation outcomes"],
  },
];

const FeaturesGridR = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Verify 1,000 Leads in 60 Seconds
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.title} className="bg-card rounded-xl p-4 border border-border card-shadow">
            <p className="font-semibold text-foreground mb-1">{card.title}</p>
            <p className="text-sm text-muted-foreground mb-3">{card.caption}</p>
            <div className="rounded-lg border border-border bg-background p-3 space-y-2">
              {card.rows.map((row, idx) => (
                <div key={row} className="flex items-center gap-2">
                  <div className={`h-2 rounded ${idx === 0 ? "w-full" : idx === 1 ? "w-5/6" : "w-3/4"} bg-emerald-500/30`} />
                  <span className="text-[11px] text-muted-foreground">{row}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesGridR;
