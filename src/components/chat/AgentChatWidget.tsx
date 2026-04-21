import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Bot,
  Info,
  Link2,
  Minimize2,
  MoreVertical,
  SendHorizontal,
  Sparkles,
  X,
} from "lucide-react";

type Message = {
  id: number;
  role: "agent" | "user";
  text: string;
};

const quickActions = [
  "Connect me with a sales rep",
  "Show me an Agentforce demo",
  "How can Azumary help my business",
];

const AgentChatWidget = () => {
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [bottomDockOpen, setBottomDockOpen] = useState(false);
  const [centerPanelOpen, setCenterPanelOpen] = useState(false);

  const [rightInput, setRightInput] = useState("");
  const [bottomInput, setBottomInput] = useState("");
  const [centerInput, setCenterInput] = useState("");
  const [hideLaunchers, setHideLaunchers] = useState(false);

  const [rightMessages, setRightMessages] = useState<Message[]>([
    {
      id: 1,
      role: "agent",
      text: "Hi, I'm Agentforce. I can answer product questions and connect you with a sales expert.",
    },
  ]);

  const [centerMessages, setCenterMessages] = useState<Message[]>([
    {
      id: 1,
      role: "agent",
      text: "Hi, I'm Agentforce, an AI agent that can answer Azumary questions and connect you with our Sales Experts.",
    },
  ]);
  const rightScrollRef = useRef<HTMLDivElement | null>(null);
  const centerScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);

  const getAgentReply = (query: string) => {
    const normalized = query.toLowerCase();
    if (normalized.includes("sales")) {
      return "Let me get you connected to a sales expert. Please hold on for a moment.";
    }
    if (normalized.includes("demo")) {
      return "Absolutely. I can help schedule an Agentforce demo based on your use case and team size.";
    }
    return "I can help with pricing, onboarding, CRM workflows, and integration options. What would you like to explore first?";
  };

  const submitToRight = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setRightMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: "user", text: trimmed },
    ]);

    const reply = getAgentReply(trimmed);
    setTimeout(() => {
      setRightMessages((prev) => [
        ...prev,
        { id: prev.length + 1, role: "agent", text: reply },
      ]);
    }, 350);
  };

  const submitToCenter = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setCenterMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: "user", text: trimmed },
    ]);

    const reply = getAgentReply(trimmed);
    setTimeout(() => {
      setCenterMessages((prev) => [
        ...prev,
        { id: prev.length + 1, role: "agent", text: reply },
      ]);
    }, 350);
  };

  const onRightSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitToRight(rightInput);
    setRightInput("");
  };

  const onCenterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitToCenter(centerInput);
    setCenterInput("");
  };

  const onBottomQuickAction = (value: string) => {
    setBottomDockOpen(false);
    setCenterPanelOpen(true);
    submitToCenter(value);
  };

  useEffect(() => {
    if (!centerPanelOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [centerPanelOpen]);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastY) < 2) {
        return;
      }
      lastY = currentY;
      setHideLaunchers(true);

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = window.setTimeout(() => {
        setHideLaunchers(false);
      }, 280);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!rightPanelOpen || !rightScrollRef.current) {
      return;
    }
    rightScrollRef.current.scrollTo({
      top: rightScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [rightMessages, rightPanelOpen]);

  useEffect(() => {
    if (!centerPanelOpen || !centerScrollRef.current) {
      return;
    }
    centerScrollRef.current.scrollTo({
      top: centerScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [centerMessages, centerPanelOpen]);

  return (
    <>
      {!rightPanelOpen && (
        <button
          type="button"
          onClick={() => setRightPanelOpen(true)}
          className={[
            "fixed bottom-6 right-6 z-[70] flex items-center justify-center gap-2 rounded-full bg-[#145fe1] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#0f4dbd]",
            hideLaunchers ? "translate-y-24 opacity-0 pointer-events-none" : "translate-y-0 opacity-100",
          ].join(" ")}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <Bot className="h-4 w-4" />
          </div>
          Ask Agentforce
        </button>
      )}

      <div
        className={[
          "fixed bottom-24 right-2 z-[70] w-[calc(100vw-1rem)] sm:right-6 sm:w-[380px]",
          "transition-all duration-300 ease-out",
          rightPanelOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-6 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2 text-[22px] font-semibold text-[#0d2b57]">
              <span>Agentforce</span>
              <Info className="h-4 w-4 text-[#0d2b57]" />
            </div>
            <div className="flex items-center gap-2 text-[#0d2b57]">
              <button
                type="button"
                className="rounded-md p-1 hover:bg-slate-100"
                aria-label="Options"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-md p-1 hover:bg-slate-100"
                aria-label="Minimize chat"
                onClick={() => setRightPanelOpen(false)}
              >
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={rightScrollRef}
            className="max-h-[55vh] space-y-4 overflow-y-auto bg-[#f7f9fc] p-4"
          >
            <h3 className="text-center text-4xl font-bold leading-tight text-[#0d2b57]">
              How can
              <br />
              <span className="text-[#1359d1]">Agentforce</span> help?
            </h3>
            <p className="text-center text-sm text-slate-500">Agentforce joined</p>

            {rightMessages.map((message) => (
              <div
                key={message.id}
                className={[
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start",
                ].join(" ")}
              >
                {message.role === "agent" && (
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d9e8ff] text-[#1359d1]">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={[
                    "max-w-[82%] rounded-2xl px-4 py-3 text-[17px] leading-relaxed",
                    message.role === "agent"
                      ? "bg-white text-slate-700"
                      : "bg-[#1359d1] text-white",
                  ].join(" ")}
                >
                  {message.text}
                </div>
              </div>
            ))}

            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={`right-${action}`}
                  type="button"
                  onClick={() => submitToRight(action)}
                  className="w-full rounded-lg border border-[#145fe1] bg-white px-4 py-2 text-left text-sm font-semibold text-[#145fe1] transition-colors hover:bg-[#edf4ff]"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={onRightSubmit} className="border-t border-border bg-white p-3">
            <div className="flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1">
              <Sparkles className="h-4 w-4 text-slate-500" />
              <input
                value={rightInput}
                onChange={(event) => setRightInput(event.target.value)}
                placeholder="Message Agentforce"
                className="h-10 flex-1 border-none bg-transparent text-base outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#145fe1] p-2 text-white transition-colors hover:bg-[#0f4dbd]"
                aria-label="Send message"
              >
                <SendHorizontal className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {!bottomDockOpen && !centerPanelOpen && (
        <button
          type="button"
          onClick={() => setBottomDockOpen(true)}
          className={[
            "fixed bottom-6 left-1/2 z-[65] hidden -translate-x-1/2 rounded-full bg-[#145fe1] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#0f4dbd] sm:block",
            hideLaunchers ? "translate-y-24 opacity-0 pointer-events-none" : "translate-y-0 opacity-100",
          ].join(" ")}
        >
          Open Agentforce Dock
        </button>
      )}

      {bottomDockOpen && !centerPanelOpen && (
        <div className="fixed inset-x-2 bottom-6 z-[70] sm:inset-x-0 sm:mx-auto sm:w-[min(1040px,92vw)]">
          <button
            type="button"
            aria-label="Minimize widget"
            className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#7a7a7a] text-white"
            onClick={() => setBottomDockOpen(false)}
          >
            <Minimize2 className="h-4 w-4" />
          </button>
          <div className="rounded-2xl bg-gradient-to-r from-[#1748c7] to-[#0f73d9] p-4 shadow-2xl">
            <div className="mb-3 flex items-center gap-2 rounded-xl bg-white px-4 py-3">
              <Sparkles className="h-5 w-5 text-slate-400" />
              <input
                value={bottomInput}
                onChange={(event) => setBottomInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && bottomInput.trim()) {
                    onBottomQuickAction(bottomInput);
                    setBottomInput("");
                  }
                }}
                placeholder="Hi Ayush, ask me about products, features, and pricing, or connect to a sales rep."
                className="h-8 flex-1 border-none bg-transparent text-xl text-slate-600 outline-none"
              />
              <button
                type="button"
                aria-label="Open chat"
                onClick={() => {
                  if (bottomInput.trim()) {
                    onBottomQuickAction(bottomInput);
                    setBottomInput("");
                    return;
                  }
                  setCenterPanelOpen(true);
                  setBottomDockOpen(false);
                }}
                className="text-slate-300 transition-colors hover:text-[#145fe1]"
              >
                <SendHorizontal className="h-8 w-8" />
              </button>
            </div>
            <div className="grid gap-2 md:grid-cols-3">
              {quickActions.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => onBottomQuickAction(action)}
                  className="rounded-md border border-white/70 px-4 py-2 text-center text-2xl font-semibold text-white transition-colors hover:bg-white/15"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {centerPanelOpen && (
        <div className="fixed inset-0 z-[80] bg-black/40 p-2 backdrop-blur-[1px] sm:p-6">
          <div className="mx-auto mt-16 flex h-[88vh] w-full max-w-[1540px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#eff1fb] shadow-2xl sm:mt-8 sm:h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
              <div className="flex items-center gap-3 text-3xl font-medium text-[#0d2b57] sm:text-4xl">
                <span>Agentforce</span>
                <Info className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-4 text-[#0d2b57]">
                <MoreVertical className="h-5 w-5" />
                <button
                  type="button"
                  onClick={() => setCenterPanelOpen(false)}
                  className="rounded-md p-1 hover:bg-slate-100"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={centerScrollRef}
              className="flex-1 overflow-y-auto px-4 py-5 sm:px-10 sm:py-8"
            >
              <h2 className="mb-8 text-center text-4xl font-bold leading-tight text-[#0d2b57] sm:text-6xl">
                How can <span className="text-[#145fe1]">Agentforce</span> help?
              </h2>
              <p className="mb-8 text-center text-lg text-slate-500 sm:text-2xl">Agentforce joined</p>

              <div className="mx-auto max-w-[980px] space-y-7">
                {centerMessages.map((message) => (
                  <div
                    key={message.id}
                    className={[
                      "flex gap-3",
                      message.role === "user" ? "justify-end" : "justify-start",
                    ].join(" ")}
                  >
                    {message.role === "agent" && (
                      <div className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9e8ff] text-[#145fe1]">
                        <Bot className="h-5 w-5" />
                      </div>
                    )}
                    <div
                      className={[
                        "max-w-[84%] rounded-xl px-5 py-4 text-base leading-relaxed sm:text-2xl",
                        message.role === "agent"
                          ? "bg-white text-slate-700"
                          : "bg-[#dce4f1] text-[#0d2b57]",
                      ].join(" ")}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 bg-[#eff1fb] p-4 sm:px-10 sm:py-6">
              <form onSubmit={onCenterSubmit} className="mx-auto max-w-[1100px]">
                <div className="flex items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-2 shadow-sm">
                  <input
                    value={centerInput}
                    onChange={(event) => setCenterInput(event.target.value)}
                    placeholder="Message Agentforce"
                    className="h-12 flex-1 border-none bg-transparent text-lg text-slate-700 outline-none sm:text-2xl"
                  />
                  <button
                    type="button"
                    className="rounded-full p-2 text-[#0d2b57] hover:bg-slate-100"
                    aria-label="Attach"
                  >
                    <Link2 className="h-6 w-6" />
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#e8e8e8] p-3 text-[#0d2b57] transition-colors hover:bg-[#d9d9d9]"
                    aria-label="Send"
                  >
                    <SendHorizontal className="h-6 w-6" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AgentChatWidget;
