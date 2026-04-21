import { useEffect, useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import {
  CheckCircle2,
  ChevronRight,
  Building2,
  Crown,
  MessageCircleMore,
  Search,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const trustLogos = ["Founders", "Marketers", "Agencies", "Recruiters", "Sales Teams", "SMBs"];

const workflowGuides = [
  {
    videoTitle: "Bulk Message workflow demo",
    embedUrl:
      "https://www.youtube.com/embed/sXsNHsOgj94?autoplay=1&mute=1&playsinline=1&loop=1&playlist=sXsNHsOgj94&rel=0",
    title: "How to run Buk Message?",
    steps: [
      "Open Sidebar and web.whatsapp.com",
      "Click \"Send Bulk Message\" workflow",
      "Add Numbers",
      "Type Message",
      "Click Save, Run, and Start Run.",
    ],
  },
  {
    videoTitle: "Bulk Add to Contact workflow demo",
    embedUrl:
      "https://www.youtube.com/embed/tCEI59oRfRc?autoplay=1&mute=1&playsinline=1&loop=1&playlist=tCEI59oRfRc&rel=0",
    title: "How to save Bulk Contacts?",
    steps: [
      "Open Sidebar and web.whatsapp.com",
      "Click \"Add bulk numbers to contact list\" workflow",
      "Add Numbers",
      "Click Save, Run, and Start Run.",
    ],
  },
];

const safetyMetrics = [
  { label: "Daily Send Limit", value: "100 messages/day" },
  { label: "Hourly Send Limit", value: "20 messages/hour" },
  { label: "Typing Speed", value: "1x human speed" },
  { label: "Wait Time After Send", value: "12 seconds" },
  { label: "WhatsApp Safety Mode", value: "Safe and Efficient" },
];

const safetyFunnels = [
  {
    title: "New Funnel",
    stages: [
      { label: "100 messages sent", width: "w-full", bg: "bg-[#DCFCE7]" },
      { label: "10 replied", width: "w-[78%]", bg: "bg-[#BBF7D0]" },
      { label: "1 converted", width: "w-[52%]", bg: "bg-[#86EFAC]" },
    ],
  },
  {
    title: "Followup Funnel",
    stages: [
      { label: "90 follow-ups sent", width: "w-[92%]", bg: "bg-[#A7F3D0]" },
      { label: "20 replied", width: "w-[70%]", bg: "bg-[#4ADE80]" },
      { label: "4 converted", width: "w-[48%]", bg: "bg-[#22C55E]" },
    ],
  },
];

const benefitCards = [
  {
    icon: MessageCircleMore,
    title: "Individuals and Freelancers",
    body: "Manage client follow-ups, leads, and repeat outreach on WhatsApp Web without juggling manual chats all day.",
    points: ["Reply faster to inbound leads", "Run simple WhatsApp follow-up batches", "Keep outreach personal without extra tools"],
  },
  {
    icon: Crown,
    title: "Founders & CEOs",
    body: "Build leadership visibility on WhatsApp while keeping prospecting, investor outreach, and relationship follow-ups organized.",
    points: ["Save time on repeated WhatsApp sends", "Reach leads and partners with structured flows", "Stay visible without hiring an ops team first"],
  },
  {
    icon: Search,
    title: "Executives & Leaders",
    body: "Use WhatsApp campaigns to nurture warm opportunities, reconnect with contacts, and maintain consistent top-of-mind presence.",
    points: ["Share updates with targeted contact lists", "Support relationship-led outbound on WhatsApp", "Track repeat follow-up without missing replies"],
  },
  {
    icon: Building2,
    title: "Agencies & Teams",
    body: "Coordinate WhatsApp outreach across clients or internal campaigns with reusable workflows, pacing, and clean execution.",
    points: ["Manage multiple WhatsApp outreach flows", "Support team collaboration from one process", "Scale contact adds and message runs safely"],
  },
];

const integrations = [
  "Chrome Extension",
  "WhatsApp Web",
  "Run History",
  "Quick Start",
  "Workflow Setup",
  "Safety Mode",
  "Message Preview",
  "Status Tracker",
  "Run Confirm",
  "Sidebar Assistant",
];

const faqItems = [
  {
    question: "What is AzuWhat?",
    answer:
      "AzuWhat is a Chrome extension for WhatsApp Web that helps you run bulk messaging, bulk contact saving, templates, and guided workflows from one sidebar.",
  },
  {
    question: "How does bulk messaging work?",
    answer:
      "You open WhatsApp Web, launch the sidebar, choose the Send Bulk Message workflow, add numbers, type your message, then save and start the run. AzuWhat follows the workflow step by step for you.",
  },
  {
    question: "Can I bulk add contacts too?",
    answer:
      "Yes. AzuWhat includes a workflow for adding bulk numbers to your contact list. You paste the numbers, save the workflow, and start the run directly inside WhatsApp Web.",
  },
  {
    question: "How do message templates work?",
    answer:
      "Templates help you reuse the same message structure across multiple WhatsApp sends. This makes repeated outreach faster and keeps your messaging consistent.",
  },
  {
    question: "Are there safety controls?",
    answer:
      "Yes. AzuWhat gives you simple safety settings like send limits, wait time after send, and human-speed pacing so your runs stay slower, cleaner, and easier to manage.",
  },
  {
    question: "Does it work directly inside WhatsApp Web?",
    answer:
      "Yes. AzuWhat is designed to work inside WhatsApp Web through a Chrome extension sidebar, so you do not need to keep switching between different tools or tabs.",
  },
  {
    question: "How quickly can I get started?",
    answer:
      "Most users can get started in a few minutes. Install the extension, open WhatsApp Web, choose a workflow, add your numbers or message, and begin your first run.",
  },
  {
    question: "Is AzuWhat suitable for agencies and teams?",
    answer:
      "Yes. Agencies, sales teams, founders, and operators can use AzuWhat to manage repeated WhatsApp outreach, contact organization, and follow-up workflows more efficiently.",
  },
];

const darkList = [
  "Unlimited campaigns",
  "Unlimited follow ups",
  "Unlimited sender accounts",
  "Unlimited integrations",
  "Unlimited Contacts",
  "Meta Approved Message Templates",
  "Smart reports",
  "Premium support",
];

const sectionWrap = "mx-auto w-full max-w-[1180px] px-4 md:px-6";
const cardClass =
  "rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.10)]";
const primaryBtn =
  "inline-flex items-center justify-center rounded-[10px] bg-[#21C063] px-7 py-4 text-base font-semibold text-white shadow-[0_8px_20px_rgba(33,192,99,0.25)] transition-colors hover:bg-[#169a4d]";
const secondaryBtn =
  "inline-flex items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-transparent px-7 py-4 text-base font-semibold text-[#374151] transition-colors hover:bg-white";

const SectionTitle = ({ title, text }: { title: string; text?: string }) => (
  <div className="mx-auto mb-10 max-w-3xl text-center">
    <h2 className="text-3xl font-bold leading-tight text-[#1F2937] md:text-[40px] md:leading-[48px]">{title}</h2>
    {text ? <p className="mt-4 text-base leading-7 text-[#6B7280] md:text-lg">{text}</p> : null}
  </div>
);

const MockProductCanvas = () => (
  <div className="overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
    <img src="/dashboard.JPG" alt="AzuWhat dashboard workflow preview" className="h-auto w-full object-cover" />
  </div>
);

const Index = () => {
  const [apiEmail, setApiEmail] = useState("");
  const [apiLoading, setApiLoading] = useState(false);

  useEffect(() => {
    document.title = "AzuWhat - Smart Whatsapp Automation";
  }, []);

  const handleApiRequest = (e: React.FormEvent) => {
    e.preventDefault();

    if (!apiEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(apiEmail)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }

    setApiLoading(true);

    const formData = new FormData();
    formData.append("Name", "WhatsApp API Request");
    formData.append("Email", apiEmail);

    fetch("https://script.google.com/macros/s/AKfycbwfXzGJDId5N1zW6hsiRr7hI9iuBHIAFKxrN-Qezdb-IivF8PygPvSuXANw_4lg-jBBaw/exec", {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    toast({
      title: "Request submitted",
      description: "We will reach out with WhatsApp API platform details.",
    });

    setApiEmail("");
    setApiLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#1F2937]">
      <Navbar />

      <main>
        <section className="pb-20 pt-24 md:pt-[120px]">
          <div className={sectionWrap}>
            <div className="mx-auto max-w-[760px] text-center">
              <h1 className="text-4xl font-bold leading-tight text-[#1F2937] md:text-[56px] md:leading-[64px]">
                Automate WhatsApp workflows without leaving your browser
              </h1>
              <p className="mt-6 text-base leading-7 text-[#6B7280] md:text-lg">
                AzuWhat supercharges WhatsApp Web with bulk messaging, bulk contact add, templates, and safety controls.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="/install" className={primaryBtn}>
                  Add to Chrome - it's Free
                </a>
                <a href="#send-messages-workflow" className={secondaryBtn}>
                  See how it works
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#6B7280]">
                {["No coding required", "Quick Start workflows", "Built for WhatsApp Web"].map((item) => (
                  <div key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12">
              <MockProductCanvas />
            </div>
          </div>
        </section>

        <section className="bg-white py-10">
          <div className={`${sectionWrap} grid grid-cols-2 items-center gap-6 text-center text-sm font-medium text-[#6B7280] sm:grid-cols-3 lg:grid-cols-6`}>
            {trustLogos.map((logo) => (
              <div key={logo} className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-4">
                {logo}
              </div>
            ))}
          </div>
        </section>

        <section id="workflows" className="py-20">
          <div className={sectionWrap}>
            <SectionTitle title="Powerful workflows for bulk messaging and contact automation" />
            <div className="space-y-10">
              {workflowGuides.map((guide, index) => (
                <div
                  key={guide.videoTitle}
                  id={index === 0 ? "send-messages-workflow" : undefined}
                  className="grid gap-6 lg:grid-cols-2 lg:items-center"
                >
                  <div className={cardClass}>
                    <p className="mb-4 text-sm font-semibold text-[#374151]">{guide.videoTitle}</p>
                    <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                      <div className="aspect-video w-full">
                        <iframe
                          className="h-full w-full"
                          src={guide.embedUrl}
                          title={guide.videoTitle}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-[#1F2937]">{guide.title}</h3>
                    {guide.steps.map((step) => (
                      <div key={step} className="flex items-center gap-2 text-[#374151]">
                        <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className={`${cardClass} p-8 md:p-10`}>
              <h3 className="text-2xl font-semibold text-[#1F2937]">Safety Control</h3>
              <div className="mt-6 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                {safetyMetrics.map((item) => (
                  <div key={item.label} className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                    <p className="text-xs text-[#6B7280]">{item.label}</p>
                    <p className="mt-1 text-xl font-semibold text-[#1F2937]">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_260px]">
                <div className="rounded-xl border border-[#E5E7EB] p-4">
                  <img src="/safety_focus.JPG" alt="AzuWhat safety control dashboard snapshot" className="h-auto w-full rounded-xl border border-[#E5E7EB]" />
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                  <p className="text-sm font-medium text-[#374151]">Simple Funnel</p>
                  <p className="mt-2 text-xs leading-5 text-[#6B7280]">
                    Simple example of what a normal WhatsApp sending flow can look like when you send slowly and safely.
                  </p>
                  <div className="mt-4 space-y-5">
                    {safetyFunnels.map((funnel) => (
                      <div key={funnel.title}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A]">{funnel.title}</p>
                        <div className="space-y-3">
                          {funnel.stages.map((stage) => (
                            <div key={stage.label} className={`mx-auto flex ${stage.width} items-center justify-center whitespace-nowrap rounded-full px-4 py-3 text-sm font-medium text-[#14532D] ${stage.bg}`}>
                              {stage.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl border border-dashed border-[#BBF7D0] bg-white p-3">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#16A34A]">Safe usage note</p>
                    <p className="mt-2 text-xs leading-5 text-[#6B7280]">
                      Keep the speed human, send fewer messages per hour, and grow volume slowly over time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className="mx-auto max-w-4xl rounded-[28px] border border-[#D1FAE5] bg-[#F0FDF4] p-8 shadow-[0_18px_50px_rgba(34,197,94,0.10)] md:p-10">
              <div className="flex items-center gap-1 text-[#84CC16]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span key={index} className="text-2xl leading-none">
                    ★
                  </span>
                ))}
              </div>
              <p className="mt-5 text-left text-2xl leading-10 text-[#1F2937]">
                "AzuWhat made WhatsApp outreach much easier to run. The safety controls, guided steps, and quick workflows helped us send in a more careful way without slowing the team down."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-lg font-semibold text-white">RS</div>
                <div className="text-left">
                  <p className="text-lg font-semibold text-[#166534]">Riya Sharma</p>
                  <p className="text-sm text-[#4B5563]">Customer Success Manager, IT Services Firm</p>
                </div>
              </div>
              <div className="mt-6 inline-flex rounded-full bg-[#DCFCE7] px-5 py-2 text-sm font-semibold text-[#16A34A]">
                Improved safe sending and faster onboarding
              </div>
            </div>
          </div>
        </section>

        <section id="safety" className="py-20">
          <div className={sectionWrap}>
            <SectionTitle
              title="Built for Professionals"
              text="Purpose-built for WhatsApp outreach, follow-ups, and contact management across solo operators, founders, leaders, and teams."
            />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {benefitCards.map(({ icon: Icon, title, body, points }) => (
                <article key={title} className={cardClass}>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF2FF]">
                    <Icon className="h-5 w-5 text-[#21C063]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1F2937]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6B7280]">{body}</p>
                  <div className="mt-4 space-y-2">
                    {points.map((point) => (
                      <div key={point} className="flex items-start gap-2 text-sm leading-6 text-[#374151]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#21C063]">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className={`${cardClass} p-8 md:p-10`}>
              <SectionTitle title="AzuWhat fits naturally into your WhatsApp workflow" />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {integrations.map((name) => (
                  <div key={name} className="rounded-xl border border-[#E5E7EB] bg-white p-4 text-center text-sm shadow-sm">
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#21C063] to-[#169a4d] p-8 text-white md:p-12">
              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_280px] lg:items-center">
                <div>
                  <h2 className="text-3xl font-bold leading-tight md:text-4xl">Reach key prospects directly and convert them into leads</h2>
                  <a href="/install" className="mt-6 inline-flex items-center rounded-[10px] bg-white px-7 py-4 font-semibold text-[#0f5132] transition hover:bg-[#F3F4F6]">
                    Add to Chrome - it's Free
                  </a>
                </div>
              </div>
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className="rounded-3xl bg-[#0F172A] p-8 text-white md:p-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                <div>
                  <h2 className="text-3xl font-bold leading-tight md:text-4xl">Unlock endless possibilities to grow your business</h2>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-white/75">
                    Request access to our WhatsApp API platform for larger scale messaging, approved templates, and contact-first workflows.
                  </p>
                  <form onSubmit={handleApiRequest} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Input
                      placeholder="Enter your work email"
                      type="email"
                      value={apiEmail}
                      onChange={(e) => setApiEmail(e.target.value)}
                      className="h-12 border-white/20 bg-white text-[#111827] placeholder:text-[#6B7280] sm:max-w-[320px]"
                    />
                    <button
                      type="submit"
                      disabled={apiLoading}
                      className="inline-flex h-12 items-center justify-center rounded-[10px] bg-[#21C063] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#169a4d] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {apiLoading ? "Submitting..." : "Request Whatsapp API Platform"}
                    </button>
                  </form>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {darkList.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <SectionTitle title="Frequently asked questions about AzuWhat" />
            <div className="mx-auto max-w-4xl rounded-2xl border border-[#E5E7EB] bg-white p-4 md:p-6">
              <Accordion type="single" collapsible>
                {faqItems.map((item, idx) => (
                  <AccordionItem key={item.question} value={`item-${idx}`} className="border-[#E5E7EB]">
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#1F2937] hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-6 text-[#6B7280]">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold leading-tight text-[#1F2937] md:text-5xl">
                Focus on conversations while AzuWhat handles repetitive WhatsApp actions
              </h2>
              <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="/install" className={primaryBtn}>
                  Add to Chrome - it's Free
                </a>
                <a
                  href="https://support.azumary.com"
                  target="_blank"
                  rel="noreferrer"
                  className={secondaryBtn}
                >
                  Talk to support
                </a>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-[#6B7280]">
                {["Chrome Web Store", "No Coding", "Quick Setup", "Safety Controls"].map((item) => (
                  <span key={item} className="rounded-full border border-[#E5E7EB] bg-white px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-8">
          <div className={sectionWrap}>
            <p className="mx-auto max-w-5xl rounded-xl border border-[#E5E7EB] bg-white px-5 py-4 text-center text-xs leading-6 text-[#6B7280]">
              AzuWhat is an independent product by{" "}
              <a href="https://www.azumary.com" target="_blank" rel="noreferrer" className="font-medium text-[#169a4d] hover:underline">
                Azumary.com
              </a>{" "}
              and is not affiliated with, endorsed by, or sponsored by WhatsApp, Facebook, or Meta.
              WhatsApp is a trademark of Meta Platforms, Inc.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
