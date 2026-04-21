import { Eye, EyeOff, KeyRound, Lock, Mail } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import loginEnvRaw from "../../logintest.env?raw";

const socialButtons = [
  { label: "Log in with Google", accent: "bg-[#DB4437]" },
  { label: "Log in with Microsoft", accent: "bg-[#2F2F2F]" },
  { label: "Sign in with Apple", accent: "bg-black" },
  { label: "Log in with your Organization", accent: "bg-[#4B5563]" },
];

const Auth = () => {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const credentials = useMemo(() => {
    const result: Record<string, string> = {};
    loginEnvRaw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .forEach((line) => {
        const [key, ...rest] = line.split("=");
        result[key] = rest.join("=").trim();
      });
    return {
      email: result.LOGIN_EMAIL ?? "",
      password: result.LOGIN_PASSWORD ?? "",
    };
  }, []);

  useEffect(() => {
    if (activeTab !== "login") return;
    if (!email || !password) return;
    if (email === credentials.email && password === credentials.password) {
      navigate("/app");
    }
  }, [activeTab, credentials.email, credentials.password, email, navigate, password]);

  return (
    <div className="min-h-screen w-full bg-[#0F1115] text-[#E6EAF2]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[2fr_3fr]">
        <section className="flex flex-col justify-between border-r border-[#232734] bg-[#0F1115] px-8 py-8 lg:px-12">
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#171A21]">
                <KeyRound className="h-4 w-4 text-[#E7FF6A]" />
              </div>
              AzuWhat
            </div>

            <div className="flex w-fit rounded-[10px] border border-[#232734] p-1 text-sm">
              <button
                className={`rounded-[8px] px-4 py-2 transition ${
                  activeTab === "login" ? "bg-[#E6EAF2] text-black" : "text-[#A0A7B4]"
                }`}
                onClick={() => setActiveTab("login")}
              >
                Log In
              </button>
              <button
                className={`rounded-[8px] px-4 py-2 transition ${
                  activeTab === "signup" ? "bg-[#E6EAF2] text-black" : "text-[#A0A7B4]"
                }`}
                onClick={() => setActiveTab("signup")}
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-3">
              {socialButtons.map((item) => (
                <button
                  key={item.label}
                  className="flex h-10 w-full items-center gap-3 rounded-lg border border-[#232734] px-4 text-sm text-[#E6EAF2] hover:bg-[#1E222B]"
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${item.accent}`} />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#6B7280]">
              <span className="h-px flex-1 bg-[#232734]" />
              Or
              <span className="h-px flex-1 bg-[#232734]" />
            </div>

            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                setError("");
                if (email === credentials.email && password === credentials.password) {
                  navigate("/app");
                  return;
                }
                setError("Invalid credentials. Try the test login from logintest.env.");
              }}
            >
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#A0A7B4]">Email</label>
                <div className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3">
                  <Mail className="h-4 w-4 text-[#6B7280]" />
                  <input
                    className="h-10 w-full bg-transparent text-sm text-[#E6EAF2] outline-none placeholder:text-[#6B7280]"
                    placeholder="Work Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#A0A7B4]">Password</label>
                <div className="flex items-center gap-2 rounded-lg border border-[#232734] bg-[#171A21] px-3">
                  <Lock className="h-4 w-4 text-[#6B7280]" />
                  <input
                    className="h-10 w-full bg-transparent text-sm text-[#E6EAF2] outline-none placeholder:text-[#6B7280]"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    className="text-[#6B7280] hover:text-white"
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                className="h-10 w-full rounded-lg bg-[#E7FF6A] text-sm font-semibold text-black hover:bg-[#D4F94D]"
                type="submit"
              >
                {activeTab === "login" ? "Log In" : "Sign Up"}
              </button>

              {error ? <p className="text-xs text-[#F87171]">{error}</p> : null}

              <div className="flex items-center justify-between text-xs text-[#A0A7B4]">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#E7FF6A]" />
                  Keep me signed in
                </label>
                <button className="text-[#A0A7B4] hover:text-white">Forgot password?</button>
              </div>
            </form>
          </div>

          <div className="space-y-2 text-center text-xs text-[#6B7280]">
            <p>2026 All Rights Reserved.</p>
            <div className="flex items-center justify-center gap-3">
              <button className="hover:text-[#A0A7B4]">Privacy</button>
              <button className="hover:text-[#A0A7B4]">Terms</button>
            </div>
          </div>
        </section>

        <section className="relative hidden items-center justify-center overflow-hidden bg-[#C9D3E6] lg:flex">
          <div
            className="absolute left-0 top-0 h-full w-full bg-[#C9D3E6]"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)" }}
          />
          <div className="relative z-10 flex h-full w-full flex-col justify-between px-16 py-16">
            <div className="max-w-[360px] rounded-2xl bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.2)]">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Contact Preview</span>
                <span className="rounded-full bg-[#E2E8F0] px-2 py-1 text-[10px]">Score 95</span>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-lg font-semibold text-[#0F172A]">Tim Zheng</p>
                <p className="text-sm text-[#475569]">CEO &amp; Founder</p>
              </div>
              <div className="mt-4 grid gap-2 text-xs text-[#475569]">
                <div className="rounded-lg bg-[#F8FAFC] px-3 py-2">Email: tim@azuwhat.io</div>
                <div className="rounded-lg bg-[#F8FAFC] px-3 py-2">Phone: +1 (415) 555-0194</div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {["Add to list", "Add to sequence", "Compose email"].map((action) => (
                  <button
                    key={action}
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-[#1F2937]"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-[420px] space-y-4 text-[#1F2937]">
              <h2 className="text-[28px] font-semibold">800,000+</h2>
              <p className="text-base text-[#334155]">
                Salespeople and marketers use our extension to prospect, connect, and convert leads faster.
              </p>
              <button className="w-fit rounded-lg bg-[#2A2F3A] px-4 py-2 text-sm font-semibold text-white">
                Get AzuWhat Chrome Extension
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Auth;
