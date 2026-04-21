import { Target, Lightbulb, Video, Wand2, Send } from "lucide-react";

const steps = [
  { icon: Target, title: "Define Strategy", desc: "Tell Azumary about your business, audience, and goals. AI generates your personalized outreach strategy." },
  { icon: Lightbulb, title: "Generate Ideas", desc: "Get a week's worth of outreach ideas tailored to your niche, audience interests, and trending topics." },
  { icon: Video, title: "Record & Capture", desc: "Record a quick video, voice note, or upload docs. Just 10 minutes of your raw expertise." },
  { icon: Wand2, title: "AI Creates Content", desc: "Azumary transforms your input into polished videos, carousels, graphics, and text posts." },
  { icon: Send, title: "Schedule & Publish", desc: "Review, customize, and schedule across all platforms with one click. Done." },
];

const ProcessTimeline = () => (
  <section id="process" className="section-padding">
    <div className="container-narrow">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          From Blank Page to Published Post in{" "}
          <span className="gradient-text">5 Simple Steps</span>
        </h2>
      </div>

      <div className="relative">
        {/* Center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 gradient-blue rounded-full hidden md:block" />

        <div className="space-y-12 md:space-y-16">
          {steps.map((step, i) => (
            <div key={step.title} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={`flex-1 ${i % 2 === 1 ? "md:text-left" : "md:text-right"}`}>
                <div className={`bg-card rounded-xl p-6 border border-border card-shadow card-hover inline-block max-w-md ${i % 2 === 1 ? "" : "md:ml-auto"}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg gradient-blue flex items-center justify-center">
                      <step.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-primary">Step {i + 1}</span>
                      <h3 className="font-bold text-foreground">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>

              {/* Center dot */}
              <div className="w-8 h-8 rounded-full gradient-blue flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0 z-10 shadow-lg">
                {i + 1}
              </div>

              <div className="flex-1 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProcessTimeline;
