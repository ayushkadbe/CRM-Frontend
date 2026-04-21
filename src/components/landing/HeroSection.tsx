import { useState } from "react";
import {
  Star,
  Video,
  Mic,
  FileText,
  Link,
  Film,
  LayoutGrid,
  Image,
  Type,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const channelIcons = [
  { src: "/linkedin.png", alt: "LinkedIn" },
  { src: "/email.png", alt: "Email" },
  { src: "/call.jfif", alt: "Call" },
  { src: "/whatsapp.png", alt: "WhatsApp" },
];

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwfXzGJDId5N1zW6hsiRr7hI9iuBHIAFKxrN-Qezdb-IivF8PygPvSuXANw_4lg-jBBaw/exec";

const HeroSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast({ title: "Please enter your email", variant: "destructive" });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }

    const formData = new FormData();
    formData.append("Name", "Website Lead");
    formData.append("Email", email);

    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    toast({
      title: "You are in.",
      description: "We will reach out to set up your first campaign.",
    });

    setEmail("");
  };

  return (
    <section
      id="hero"
      className="section-padding overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, hsl(224 73% 57% / 0.04) 0%, hsl(0 0% 100%) 60%)",
      }}
    >
      <div className="container-narrow grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-neon-yellow text-neon-foreground rounded-full px-4 py-1.5 text-sm font-semibold">
            <Star className="h-4 w-4 fill-current" />
            Get your first 10 leads this week
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] text-foreground">
            Stop Strategizing. <span className="gradient-text">Start Executing.</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg">
            Talk for 10 minutes about your business and get a complete outreach
            campaign in 48 hours. LinkedIn + email + follow-ups, ready to launch.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3 max-w-lg">
            <Input
              placeholder="Enter your email to get started"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-[10px] h-14 text-base"
            />
            <Button
              type="submit"
              className="w-full border-0 rounded-[10px] h-14 px-6 whitespace-nowrap bg-emerald-500 hover:bg-emerald-600 text-white text-base font-semibold"
            >
              Get My First Campaign Free -&gt;
            </Button>
          </form>

          <p className="text-xs text-muted-foreground font-medium">
            No credit card - First campaign free - Campaign live in 48 hours
          </p>

          <div className="flex items-center gap-2">
            {channelIcons.map((icon) => (
              <div
                key={icon.alt}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center overflow-hidden"
              >
                <img
                  src={icon.src}
                  alt={icon.alt}
                  className="h-4 w-4 object-contain"
                  loading="lazy"
                />
              </div>
            ))}
            <span className="text-sm text-muted-foreground ml-1">
              Multi-channel outreach
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Join 47 founders already in beta
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="bg-card rounded-2xl card-shadow border border-border p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-3">
                {[
                  { icon: Video, label: "Video" },
                  { icon: Mic, label: "Voice" },
                  { icon: FileText, label: "Docs" },
                  { icon: Link, label: "Links" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 text-sm font-medium text-foreground"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                    {label}
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-1">
                <div className="w-3 h-8 gradient-blue rounded-full" />
                <div className="gradient-blue text-primary-foreground rounded-xl px-4 py-3 text-xs font-bold text-center">
                  AI
                  <br />
                  Engine
                </div>
                <div className="w-3 h-8 gradient-blue rounded-full" />
              </div>

              <div className="space-y-3">
                {[
                  { icon: Film, label: "Strategy" },
                  { icon: LayoutGrid, label: "Email" },
                  { icon: Image, label: "LinkedIn" },
                  { icon: Type, label: "Calls" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 bg-primary/10 rounded-lg px-3 py-2 text-sm font-medium text-foreground"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -top-3 -right-2 bg-neon text-neon-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            AI-powered
          </div>
          <div className="absolute -bottom-3 -left-2 bg-neon text-neon-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            Strategy and content ready
          </div>
          <div className="absolute top-1/2 -right-4 bg-card text-foreground text-xs font-medium px-3 py-1.5 rounded-lg card-shadow border border-border hidden lg:block">
            1 input -&gt; 2 weeks of outreach
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
