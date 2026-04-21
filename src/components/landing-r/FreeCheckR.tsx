import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Result = { email: string; status: "Verified" | "Risky" | "Invalid"; score: string };

const classify = (email: string): Result => {
  const normalized = email.trim().toLowerCase();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
  if (!isValid) {
    return { email: normalized, status: "Invalid", score: "0%" };
  }
  if (normalized.includes("info@") || normalized.includes("support@") || normalized.includes("noreply@")) {
    return { email: normalized, status: "Risky", score: "38%" };
  }
  return { email: normalized, status: "Verified", score: "92%" };
};

const FreeCheckR = () => {
  const [emails, setEmails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const results = useMemo(() => {
    if (!submitted) {
      return [];
    }
    return emails
      .split(/[\n, ]+/)
      .map((v) => v.trim())
      .filter(Boolean)
      .slice(0, 5)
      .map(classify);
  }, [emails, submitted]);

  return (
    <section id="free-check" className="section-padding bg-muted/50">
      <div className="container-narrow">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Check 5 Emails Free in 15 Seconds
          </h2>
          <p className="text-muted-foreground mt-2">No signup. Paste up to 5 emails and see quality instantly.</p>
        </div>

        <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-5 card-shadow">
          <div className="flex flex-col md:flex-row gap-3">
            <Input
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
              placeholder="Paste emails separated by comma or new line"
              className="h-12"
            />
            <Button
              type="button"
              onClick={() => setSubmitted(true)}
              className="h-12 bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Run Quick Check
            </Button>
          </div>

          {results.length > 0 ? (
            <div className="mt-5 space-y-2">
              {results.map((row) => (
                <div key={row.email} className="rounded-lg border border-border px-3 py-2 flex items-center justify-between text-sm">
                  <span className="text-foreground">{row.email}</span>
                  <span className={`${row.status === "Verified" ? "text-emerald-700" : row.status === "Risky" ? "text-amber-600" : "text-destructive"} font-semibold`}>
                    {row.status} ({row.score})
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default FreeCheckR;
