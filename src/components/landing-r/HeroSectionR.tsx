import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { trackLeadSubmit } from "@/lib/analytics";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwfXzGJDId5N1zW6hsiRr7hI9iuBHIAFKxrN-Qezdb-IivF8PygPvSuXANw_4lg-jBBaw/exec";

const HeroSectionR = () => {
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
    formData.append("Name", "Reddit Lead");
    formData.append("Email", email);

    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    trackLeadSubmit("reddit", "hero");

    toast({
      title: "You are enrolled for early access.",
      description: "We will notify you with next steps soon.",
    });

    setEmail("");
  };

  return (
    <section
      id="hero"
      className="section-padding overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, hsl(143 70% 45% / 0.06) 0%, hsl(0 0% 100%) 60%)",
      }}
    >
      <div className="container-narrow grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-neon-yellow text-neon-foreground rounded-full px-4 py-1.5 text-sm font-semibold">
            <Star className="h-4 w-4 fill-current" />
            Validation First
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] text-foreground">
            Stop Burning Cash on <span className="gradient-text">Dead Leads.</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg">
            Build 10 Verified Conversations Before Scaling Outreach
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
              Get Early Access
            </Button>
          </form>

          <p className="text-sm font-semibold text-foreground">Plans start at $29/mo after validation</p>

          <div className="flex flex-wrap gap-2">
            {["Trusted by 382+ founders", "B2B", "Consulting", "Agencies"].map((proof) => (
              <span
                key={proof}
                className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-foreground"
              >
                {proof}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="bg-card rounded-2xl card-shadow border border-border p-5">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-emerald-300/50 bg-emerald-500/5 px-3 py-3 text-center">
                  <p className="text-xl font-extrabold text-emerald-700">3.2x</p>
                  <p className="text-[11px] text-muted-foreground">Reply rate uplift</p>
                </div>
                <div className="rounded-xl border border-sky-300/50 bg-sky-500/5 px-3 py-3 text-center">
                  <p className="text-xl font-extrabold text-sky-700">41%</p>
                  <p className="text-[11px] text-muted-foreground">Lower cost per lead</p>
                </div>
                <div className="rounded-xl border border-amber-300/60 bg-amber-400/10 px-3 py-3 text-center">
                  <p className="text-xl font-extrabold text-amber-700">48h</p>
                  <p className="text-[11px] text-muted-foreground">To first live campaign</p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background p-3">
                <p className="text-xs font-semibold text-foreground mb-2">How It Works</p>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-1 rounded bg-muted">ICP + Offer</span>
                  <span className="text-muted-foreground">-&gt;</span>
                  <span className="px-2 py-1 rounded bg-muted">AI Message Engine</span>
                  <span className="text-muted-foreground">-&gt;</span>
                  <span className="px-2 py-1 rounded bg-muted">Multichannel Sequence</span>
                  <span className="text-muted-foreground">-&gt;</span>
                  <span className="px-2 py-1 rounded bg-emerald-500/15 text-emerald-700 font-semibold">Qualified Replies</span>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background p-3">
                <p className="text-xs font-semibold text-foreground mb-2">Channels Activated</p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { src: "/linkedin.png", alt: "LinkedIn", label: "LinkedIn" },
                    { src: "/email.png", alt: "Email", label: "Email" },
                    { src: "/whatsapp.png", alt: "WhatsApp", label: "WhatsApp" },
                    { src: "/call.jfif", alt: "Call", label: "Call" },
                  ].map((channel) => (
                    <span
                      key={channel.label}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-foreground"
                    >
                      <img src={channel.src} alt={channel.alt} className="h-3.5 w-3.5 object-contain" loading="lazy" />
                      {channel.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-300/50 bg-emerald-500/5 p-3">
                <p className="text-xs font-semibold text-foreground mb-1">Typical Sprint Outcome</p>
                <p className="text-sm text-foreground">
                  100 targeted leads <span className="text-muted-foreground">-&gt;</span> 24 conversations{" "}
                  <span className="text-muted-foreground">-&gt;</span> 7 qualified calls
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -top-3 -right-2 bg-neon text-neon-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            Validation First
          </div>
          <div className="absolute -bottom-3 -left-2 bg-neon text-neon-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            10-Before-1000
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionR;
