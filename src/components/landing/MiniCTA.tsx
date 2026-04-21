import { Button } from "@/components/ui/button";

const MiniCTA = () => (
  <section className="py-12 bg-muted">
    <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
      <p className="text-lg font-semibold text-foreground">Stop letting your time and money go to waste</p>
      <Button asChild className="gradient-blue border-0 rounded-[10px] hover:opacity-90">
        <a href="#final-cta">Join the Waitlist →</a>
      </Button>
    </div>
  </section>
);

export default MiniCTA;
