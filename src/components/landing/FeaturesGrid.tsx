import { Target, Share2, CalendarClock, BarChart3, Repeat, Palette } from "lucide-react";

const features = [
  { icon: Target, title: "Outreach Strategy", desc: "AI-generated strategy aligned with your business goals and audience" },
  { icon: Share2, title: "Connect All Tools", desc: "Contact Database, Email, Linkedin, Whatsapp, and Call, all connected in one place" },
  { icon: CalendarClock, title: "Auto Scheduling", desc: "Smart scheduling at optimal times for maximum engagement" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Track performance, engagement, and growth across all platforms" },
  { icon: Repeat, title: "Outreach Experimentation", desc: "Turn one piece of outreach into a bottleneck analysis report and get new content automatically" },
  { icon: Palette, title: "Brand Customization", desc: "Consistent brand voice, colors, and style across every content" },
];

const FeaturesGrid = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Everything You Need to{" "}
          <span className="gradient-text">Build Your Personal Brand</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-card rounded-xl p-6 border border-border card-shadow card-hover">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <f.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesGrid;