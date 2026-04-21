const steps = [
  "Reddit Pain Thread",
  "Azumary Extracts 10 Prospects",
  "Launch Email + LinkedIn",
  "Track Real Replies",
  "Turn Replies Into Revenue",
];

const ProcessTimelineR = () => (
  <section id="process" className="section-padding">
    <div className="container-narrow">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Copy This Workflow: Thread to Customer in 5 Steps
        </h2>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 card-shadow">
        <div className="grid gap-3 md:grid-cols-5 items-center">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3 md:gap-2">
              <div className="w-8 h-8 shrink-0 rounded-full bg-emerald-500 text-white text-sm font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground min-h-[48px] flex items-center">
                  {step}
                </div>
              </div>
              {i < steps.length - 1 ? (
                <div className="hidden md:block text-muted-foreground font-bold px-2">-&gt;</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProcessTimelineR;
