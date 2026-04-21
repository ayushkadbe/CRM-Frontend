import { Brain, Sparkles, Cpu, Mic, Wand2, Bot } from "lucide-react";

const aiModels = [
  { icon: Brain, name: "Claude", desc: "Advanced reasoning for strategy and long-form outreach" },
  { icon: Sparkles, name: "OpenAI GPT", desc: "Creative copy, captions, and social media posts" },
  { icon: Cpu, name: "Gemini", desc: "Multimodal understanding of video, images, and text" },
  { icon: Mic, name: "Perplexity", desc: "Accurate websearch data driven context provider" },
  { icon: Wand2, name: "Deepseek", desc: "Powerful reasoning for complex strategic tasks" },
  { icon: Bot, name: "Grok", desc: "Accurate real-time posts analysis for sentiment and engagement" },
];

const logos = ["Claude", "GPT-4", "Gemini", "Perplexity", "Deepseek", "Grok"];

const AIStack = () => (
  <section id="ai-stack" className="section-padding bg-muted/50">
    <div className="container-narrow">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Powered by the Most Advanced{" "}
          <span className="gradient-text">AI Models</span> on the Market
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {aiModels.map((model) => (
          <div key={model.name} className="bg-card rounded-xl p-6 border border-border card-shadow card-hover">
            <model.icon className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-semibold text-foreground mb-1">{model.name}</h3>
            <p className="text-sm text-muted-foreground">{model.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6 opacity-40">
        {logos.map((name) => (
          <span key={name} className="text-sm font-semibold text-muted-foreground">{name}</span>
        ))}
      </div>
    </div>
  </section>
);

export default AIStack;