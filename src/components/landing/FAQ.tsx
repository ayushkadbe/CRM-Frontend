import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is Azumary?", a: "Azumary is an AI-powered platform that turns your raw expertise — video, voice notes, documents, and links into professional, ready-to-post outreach for all your social media channels." },
  { q: "How long does it take to create outreach?", a: "Just 10 minutes of capture time produces 10+ pieces of outreach. Record a quick voice note, text, context and our AI handles the rest from copywriting, formatting, and optimizing for each platform." },
  { q: "Which social platforms are supported?", a: "We support primarily Email, semiautomated Linkedin and Whatsapp, other tools comming soon. Each piece of outreach is automatically optimized for the specific platform's format and best practices." },
  { q: "Do I need technical or copywriting skills?", a: "Absolutely not. Azumary handles all the copywriting, integrations, and formatting automatically. Just share your expertise in any format, and we do the rest." },
  { q: "Is there a trial?", a: "Yes! Our Starter plan comes with a 5$ a month Beta Plan so you can experience the full power of AI-driven outreach before upgrading to basic plan." },
  { q: "How does the AI understand my context?", a: "Azumary's AI learns your unique vision, experience, data points from your initial captures. The more you use it, the better it gets at creating outreach that sounds authentically you." },
];

const FAQ = () => (
  <section className="section-padding">
    <div className="container-narrow max-w-2xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-4 bg-card">
            <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;