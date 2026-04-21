import { useCallback, useEffect, useMemo, useState } from "react";
import { trackLeadSubmit, trackPageView } from "@/lib/analytics";

type ScriptCheck = {
  id: string;
  srcMatch: string;
  label: string;
};

type Row = {
  label: string;
  value: string;
  ok: boolean;
};

const SCRIPT_CHECKS: ScriptCheck[] = [
  { id: "gtag-loader", srcMatch: "googletagmanager.com/gtag/js", label: "Google Tag Script" },
  { id: "clarity", srcMatch: "clarity.ms/tag", label: "Clarity Script" },
  { id: "mouseflow", srcMatch: "cdn.mouseflow.com/projects/", label: "Mouseflow Script" },
  { id: "fb-pixel", srcMatch: "connect.facebook.net/en_US/fbevents.js", label: "Meta Pixel Script" },
  { id: "reddit-pixel", srcMatch: "redditstatic.com/ads/pixel.js", label: "Reddit Pixel Script" },
  { id: "linkedin-insight", srcMatch: "snap.licdn.com/li.lms-analytics/insight.min.js", label: "LinkedIn Script" },
  { id: "contentsquare", srcMatch: "t.contentsquare.net/uxa/", label: "Contentsquare Script" },
];

const hasLoadedResource = (match: string) =>
  performance
    .getEntriesByType("resource")
    .some((entry) => entry.name.includes(match));

const scriptPresent = (check: ScriptCheck) => {
  const byId = document.getElementById(check.id) as HTMLScriptElement | null;
  if (byId?.src?.includes(check.srcMatch)) {
    return true;
  }

  const allScripts = Array.from(document.scripts);
  return allScripts.some((script) => script.src.includes(check.srcMatch));
};

const DebugTracking = () => {
  const [now, setNow] = useState<string>(new Date().toISOString());
  const [rows, setRows] = useState<Row[]>([]);

  const refresh = useCallback(() => {
    const checks: Row[] = [
      ...SCRIPT_CHECKS.map((check) => {
        const present = scriptPresent(check);
        const loaded = hasLoadedResource(check.srcMatch);
        return {
          label: check.label,
          value: present ? (loaded ? "present + loaded" : "present (not yet loaded)") : "missing",
          ok: present,
        };
      }),
      {
        label: "window.gtag",
        value: typeof window.gtag === "function" ? "function" : "missing",
        ok: typeof window.gtag === "function",
      },
      {
        label: "window.clarity",
        value: typeof window.clarity === "function" ? "function" : "missing",
        ok: typeof window.clarity === "function",
      },
      {
        label: "window._mfq",
        value: Array.isArray(window._mfq) ? `array (${window._mfq.length})` : "missing",
        ok: Array.isArray(window._mfq),
      },
      {
        label: "window.fbq",
        value: typeof window.fbq === "function" ? "function" : "missing",
        ok: typeof window.fbq === "function",
      },
      {
        label: "window.rdt",
        value: typeof window.rdt === "function" ? "function" : "missing",
        ok: typeof window.rdt === "function",
      },
      {
        label: "window._linkedin_data_partner_ids",
        value: Array.isArray(window._linkedin_data_partner_ids)
          ? `array (${window._linkedin_data_partner_ids.length})`
          : "missing",
        ok: Array.isArray(window._linkedin_data_partner_ids),
      },
    ];

    setRows(checks);
    setNow(new Date().toISOString());
  }, []);

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 2000);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const healthyCount = useMemo(() => rows.filter((r) => r.ok).length, [rows]);

  return (
    <main style={{ padding: 24, fontFamily: "Inter, system-ui, sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ margin: 0 }}>Tracking Debug</h1>
      <p style={{ color: "#555" }}>
        Live diagnostic for current browser session. Last refresh: <code>{now}</code>
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <button onClick={refresh} style={{ padding: "8px 12px", cursor: "pointer" }}>
          Refresh Checks
        </button>
        <button
          onClick={() => trackPageView("/debug-tracking?manual_test=1")}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Fire Test Page View
        </button>
        <button
          onClick={() => trackLeadSubmit("debug", "debug-tracking")}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Fire Test Lead
        </button>
      </div>

      <p>
        Healthy checks: <strong>{healthyCount}</strong> / <strong>{rows.length}</strong>
      </p>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "8px 4px" }}>Check</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "8px 4px" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px 4px" }}>{row.label}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px 4px", color: row.ok ? "#0a7f2e" : "#b42318" }}>
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};

export default DebugTracking;
