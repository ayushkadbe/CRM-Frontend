const GA_MEASUREMENT_ID = "G-R3HXD45P6Q";

type ScriptOptions = {
  async?: boolean;
  defer?: boolean;
};

const injectScript = (src: string, id: string, options: ScriptOptions = {}) => {
  if (document.getElementById(id)) {
    return;
  }

  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = options.async ?? true;
  script.defer = options.defer ?? false;
  script.setAttribute("data-cfasync", "false");
  document.head.appendChild(script);
};

const runTrackers = () => {
  injectScript("https://connect.facebook.net/en_US/fbevents.js", "fb-pixel", {
    defer: true,
  });
  window.fbq =
    window.fbq ||
    function (...args: unknown[]) {
      const q = (window.fbq as { queue?: unknown[] }).queue || [];
      q.push(args);
      (window.fbq as { queue?: unknown[] }).queue = q;
    };
  window.fbq("init", "669643682735641");
  window.fbq("track", "PageView");

  injectScript("https://t.contentsquare.net/uxa/519a5969399cc.js", "contentsquare", {
    defer: true,
  });

  injectScript("https://www.redditstatic.com/ads/pixel.js", "reddit-pixel", {
    defer: true,
  });
  window.rdt =
    window.rdt ||
    function (...args: unknown[]) {
      const q = (window.rdt as { callQueue?: unknown[] }).callQueue || [];
      q.push(args);
      (window.rdt as { callQueue?: unknown[] }).callQueue = q;
    };
  window.rdt("init", "a2_f5m41fzxda6p");
  window.rdt("track", "PageVisit");

  injectScript("https://snap.licdn.com/li.lms-analytics/insight.min.js", "linkedin-insight", {
    defer: true,
  });
  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  window._linkedin_data_partner_ids.push("9561601");
};

export const trackPageView = (path: string) => {
  if (window.gtag) {
    window.gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
      send_to: GA_MEASUREMENT_ID,
      transport_type: "beacon",
    });
  }
  if (window.fbq) {
    window.fbq("track", "PageView");
  }
  if (window.rdt) {
    window.rdt("track", "PageVisit");
  }
};

export const trackLeadSubmit = (channel: string, placement: string) => {
  if (window.gtag) {
    window.gtag("event", "generate_lead", {
      channel,
      placement,
      send_to: GA_MEASUREMENT_ID,
      transport_type: "beacon",
    });
  }
  if (window.fbq) {
    window.fbq("track", "Lead", { channel, placement });
  }
  if (window.rdt) {
    window.rdt("track", "Lead", { channel, placement });
  }
};

export const initAnalytics = () => {
  if (document.readyState === "complete") {
    runTrackers();
    return;
  }

  window.addEventListener("load", runTrackers, { once: true });
};
