import { Bolt, ChevronDown, ChevronRight, Mic, Search, Sparkles, Star } from "lucide-react";

const presetActions = [
  { label: "Prospecting", icon: Search },
  { label: "Research", icon: Star },
  { label: "Sequencing", icon: ChevronRight },
  { label: "Analytics", icon: Bolt },
  { label: "More", icon: ChevronDown },
];

const AIAssistantTab = () => {
  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col items-center justify-center gap-8 px-4 pb-10 text-center">
      <div className="flex flex-col items-center gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#232734] text-[#A0A7B4]">
          <Sparkles className="h-6 w-6" />
        </div>
        <h1 className="text-[20px] font-semibold">I&apos;m your AI Assistant.</h1>
        <p className="text-base text-[#A0A7B4]">Let&apos;s make a customer.</p>
      </div>

      <div className="w-full max-w-[640px] rounded-xl border border-[#232734] bg-[#171A21] p-4 text-left shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between border-b border-[#232734] pb-3 text-sm">
          <span className="font-semibold text-[#A0A7B4] underline underline-offset-4">
            Personalize your experience
          </span>
          <button className="text-[#6B7280] transition hover:text-[#FF5C5C]">×</button>
        </div>
        <textarea
          className="mt-3 h-20 w-full resize-none bg-transparent text-sm text-[#E6EAF2] outline-none placeholder:text-[#6B7280]"
          placeholder="What can I help you do?"
        />
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#A0A7B4]">
            <button className="rounded-lg border border-[#2A2F3A] px-3 py-1 text-[12px] hover:bg-[#1E222B]">
              Context
            </button>
            <span className="relative flex items-center gap-2 rounded-full bg-[#2A2F3A] px-3 py-1 text-[11px] font-semibold text-[#A0A7B4]">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
              5 CHATS LEFT
            </span>
          </div>
          <button className="text-[#A0A7B4] hover:text-white" aria-label="Voice input">
            <Mic className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="text-xs font-semibold text-[#6B7280]">Start with a preset</span>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {presetActions.map((action) => (
            <button
              key={action.label}
              className="flex items-center gap-2 rounded-full border border-[#2A2F3A] px-3 py-1 text-sm text-[#A0A7B4] transition hover:bg-[#1E222B]"
            >
              <action.icon className="h-4 w-4" />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      <button className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        ?
      </button>
    </section>
  );
};

export default AIAssistantTab;
