import { Bell, Bolt, CheckCircle2, ChevronRight, Sparkles, Star } from "lucide-react";

const essentials = [
  {
    label: "CONNECT MAILBOX",
    body: "Use AzuWhat to send, track, and schedule emails from your inbox.",
  },
  {
    label: "DOWNLOAD THE CHROME EXTENSION",
    body: "Prospect anywhere by bringing AzuWhat into your workflow.",
  },
];

const outbound = [
  { label: "REVIEW YOUR COMPANY PROFILE", body: "Make sure your messaging and ICP are aligned." },
  { label: "REFINE WHO YOU’RE TARGETING", body: "Focus on the best-fit accounts to start." },
  { label: "CHOOSE HOW TO CONNECT", body: "Pick your outreach mix for the first plays." },
];

const plays = [
  {
    title: "Launch an AI-Powered Outbound Campaign",
    action: "Launch Play",
    color: "bg-[#4A6CF7]",
  },
  {
    title: "Find and Engage High-Potential Accounts",
    action: "Set up",
    color: "bg-[#2E90FA]",
  },
  {
    title: "Reveal and Route Anonymous Website Visitors",
    action: "Launch Play",
    color: "bg-[#F59E0B]",
  },
  {
    title: "Get AI-Powered Insights Before Meetings",
    action: "Set up",
    color: "bg-[#D946EF]",
  },
];

const trainings = [
  {
    date: "MAR 23, 2026",
    time: "8:30 pm - 9:15 pm",
    title: "Find Leads + Book Meetings using AI Assistant",
  },
  {
    date: "MAR 26, 2026",
    time: "7:30 pm - 8:15 pm",
    title: "Scale outbound with targeting + enrichment",
  },
  {
    date: "APR 1, 2026",
    time: "6:00 pm - 6:45 pm",
    title: "Turn website traffic into meetings",
  },
  {
    date: "APR 3, 2026",
    time: "5:00 pm - 5:45 pm",
    title: "Multi-channel outreach workflows",
  },
];

const HomeTab = () => {
  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold">Welcome, Ayush 👋</h1>
          <p className="mt-1 text-sm text-[#A0A7B4]">Let’s set you up for a strong first week.</p>
        </div>
        <button className="hidden items-center gap-2 rounded-lg border border-[#232734] px-4 py-2 text-sm text-[#A0A7B4] hover:bg-[#1E222B] md:flex">
          <Bell className="h-4 w-4" /> Notifications
        </button>
      </section>

      <section className="rounded-xl border border-[#232734] bg-[#171A21] p-5">
        <div className="flex items-center gap-4 border-b border-[#1F2430] pb-4 text-sm">
          <button className="font-semibold text-[#E6EAF2]">Setup</button>
          <button className="text-[#A0A7B4]">Recommendations</button>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[#232734] bg-[#0F1115] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#E7FF6A]" />
                <h3 className="text-sm font-semibold">Set up essentials to work smarter in AzuWhat</h3>
              </div>
              <button className="rounded-lg bg-[#E7FF6A] px-3 py-1 text-xs font-semibold text-black hover:bg-[#D4F94D]">
                Start
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {essentials.map((item) => (
                <div key={item.label} className="flex gap-3 rounded-lg border border-[#232734] bg-[#171A21] p-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-[#6B7280]" />
                  <div>
                    <p className="text-xs font-semibold text-[#E6EAF2]">{item.label}</p>
                    <p className="mt-1 text-xs text-[#A0A7B4]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#232734] bg-[#0F1115] p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Set up targeting for outbound outreach</h3>
              <button className="rounded-lg bg-[#E7FF6A] px-3 py-1 text-xs font-semibold text-black hover:bg-[#D4F94D]">
                Start
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {outbound.map((item) => (
                <div key={item.label} className="flex gap-3 rounded-lg border border-[#232734] bg-[#171A21] p-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-[#6B7280]" />
                  <div>
                    <p className="text-xs font-semibold text-[#E6EAF2]">{item.label}</p>
                    <p className="mt-1 text-xs text-[#A0A7B4]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C5CFF]/20">
            <Bolt className="h-4 w-4 text-[#7C5CFF]" />
          </div>
          <div>
            <h2 className="text-base font-semibold">Start strong with expert-built Plays and guided training</h2>
            <p className="text-xs text-[#A0A7B4]">Get momentum with proven go-to-market plays.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {plays.map((play) => (
            <div
              key={play.title}
              className="flex h-40 flex-col justify-between rounded-xl p-4 text-white shadow-[0_2px_8px_rgba(0,0,0,0.4)] transition hover:-translate-y-1"
              style={{ backgroundColor: "transparent" }}
            >
              <div className={`rounded-lg ${play.color} p-3`}>
                <Star className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm font-semibold">{play.title}</p>
              <button className="flex items-center gap-1 text-xs text-white/90">
                {play.action} <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#232734]">
            <Bolt className="h-4 w-4 text-[#E7FF6A]" />
          </div>
          <h2 className="text-base font-semibold">Upcoming trainings</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {trainings.map((training) => (
            <div key={training.title} className="rounded-xl border border-[#232734] bg-[#171A21] p-4">
              <p className="text-xs font-semibold text-[#6B7280]">{training.date}</p>
              <p className="text-xs text-[#A0A7B4]">{training.time}</p>
              <p className="mt-3 text-sm font-semibold">{training.title}</p>
              <button className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#E7FF6A]">
                Save your spot <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#232734] bg-[#171A21] p-4 md:p-5">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F2430]">
              <Sparkles className="h-5 w-5 text-[#E7FF6A]" />
            </div>
            <div>
              <p className="text-sm font-semibold">Connect with an AzuWhat certified expert on Upwork</p>
              <p className="text-xs text-[#A0A7B4]">Get matched with a specialist to customize your stack.</p>
            </div>
          </div>
          <button className="rounded-lg bg-[#E7FF6A] px-4 py-2 text-sm font-semibold text-black hover:bg-[#D4F94D]">
            Connect with an expert
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomeTab;
