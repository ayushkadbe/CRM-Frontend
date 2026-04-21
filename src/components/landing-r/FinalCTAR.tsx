import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { trackLeadSubmit } from "@/lib/analytics";

const FinalCTAR = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("Name", "Reddit Waitlist User");
    formData.append("Email", email);

    fetch("https://script.google.com/macros/s/AKfycbwfXzGJDId5N1zW6hsiRr7hI9iuBHIAFKxrN-Qezdb-IivF8PygPvSuXANw_4lg-jBBaw/exec", {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    trackLeadSubmit("reddit", "final_cta");

    toast({
      title: "You are enrolled for early access.",
      description: "We will notify you with next steps soon.",
    });

    setEmail("");
    setLoading(false);
  };

  return (
    <section
      id="final-cta"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, hsl(143 70% 32%), hsl(143 64% 42%), hsl(143 75% 24%))",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container-narrow relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Get Early Access?
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <Input
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-[10px] h-12 bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/60"
          />

          <Button
            type="submit"
            disabled={loading}
            className="bg-white text-emerald-700 hover:bg-white/90 rounded-[10px] h-12 px-6 whitespace-nowrap font-semibold"
          >
            {loading ? "Joining..." : "Get Early Access"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default FinalCTAR;
