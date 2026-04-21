import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const sectionWrap = "mx-auto w-full max-w-[1100px] px-6 md:px-10 lg:px-12";

const steps = [
  {
    title: "Download the AzuWhat WhatsApp Automation Extension",
    description:
      "Click the download button to get the latest installation package. Keep the file in your Downloads folder so it is easy to find in the next step.",
    image: "/install/1.jpg",
    buttons: [
      { label: "Download", variant: "primary" },
    ],
  },
  {
    title: "Unzip the file",
    description:
      "Right-click the downloaded file and choose Extract All. This creates a clean folder you can open in the next step.",
    image: "/install/2.jpg",
  },
  {
    title: "Open installation folder",
    description:
      "Open the extracted folder to confirm the extension files are present and ready to load into Chrome.",
    image: "/install/3.png",
  },
  {
    title: "Open Chrome extensions",
    description:
      "In Chrome, open the Extensions page from the menu. You can also paste chrome://extensions in the address bar.",
    image: "/install/4.png",
  },
  {
    title: "Enable the Developer mode",
    description:
      "Switch on Developer mode in the top-right corner so Chrome allows loading unpacked extensions.",
    image: "/install/5.png",
  },
  {
    title: "Install the extension",
    description:
      "Click “Load unpacked” and select the folder you extracted earlier. Chrome will confirm the extension was added.",
    image: "/install/6.1.png",
    imageAlt: "Drag the Installation File folder to the extension page.",
    imageCaption: "Drag the Installation File folder to the extension page.",
    secondaryImage: "/install/6.2.png",
    secondaryAlt: "Or click the Load unpacked, then select the Installation File folder.",
    secondaryCaption: "Or click the Load unpacked, then select the Installation File folder.",
  },
  {
    title: "Pin the extension for easy access",
    description:
      "Open the extensions menu and click the pin icon so AzuWhat is always visible in your toolbar.",
    image: "/install/7.png",
  },
  {
    title: "Success",
    description:
      "The AzuWhat sidebar should open with workflow options and a Start button ready to use.",
    image: "/install/8.png",
  },
];

const tips = [
  {
    title: "Update your Chrome",
    description:
      "Make sure Chrome is fully updated before installation. This prevents extension loading issues and keeps everything stable.",
    image: "/install/update1.PNG",
  },
  {
    title: "Use specific keywords",
    description:
      "Sharper keywords and lists keep automation clean. Try grouping contacts by campaign, intent, or location.",
    buttons: ["Open WhatsApp Web", "Send bulk messages", "Add bulk numbers to contact list"],
  },
  {
    title: "Avoid doing any actions within the browser",
    description:
      "While a workflow is running, avoid clicking or typing in the same Chrome window. Let the run finish without interruptions.",
  },
  {
    title: "Use VPS for multiple browsers",
    description:
      "If you run several browsers at once, use a VPS to keep each session clean and reduce local device load.",
  },
];

const StepIndicator = ({ index }: { index: number }) => (
  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2FBF71] bg-[#D7F3E3] text-sm font-semibold text-[#1F8F55]">
    {index + 1}
  </div>
);

const Install = () => {
  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#111111]">
      <Navbar />

      <main>
        <section className="bg-gradient-to-b from-[#D7F3E3] via-[#DFF6E8] to-[#F7F7F7] py-10">
          <div className="mx-auto w-full max-w-[1100px] px-4">
            <div className="mx-auto max-w-[720px] text-center">
              <h1 className="text-4xl font-bold leading-tight md:text-[42px]">Installation on Chrome</h1>
              <div className="mt-4 flex items-center justify-center gap-2">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span key={idx} className="h-2.5 w-2.5 rounded-full bg-[#2FBF71]/70" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className={`${sectionWrap} space-y-[70px]`}>
            {steps.map((step, index) => (
              <div key={step.title} className="grid gap-10 lg:grid-cols-[45%_55%] lg:items-start">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <StepIndicator index={index} />
                    <h2 className="text-2xl font-semibold text-[#111111]">{step.title}</h2>
                  </div>
                  <p className="text-lg leading-8 text-[#4B5563]">{step.description}</p>
                  {step.buttons ? (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {step.buttons.map((button) => (
                        <button
                          key={button.label}
                          className={
                            button.variant === "primary"
                              ? "rounded-full bg-[#111111] px-7 py-3.5 text-lg font-semibold text-white"
                              : "rounded-full border border-[#D1D5DB] bg-white px-7 py-3.5 text-lg font-semibold text-[#111111]"
                          }
                        >
                          {button.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="space-y-4">
                  <div className="rounded-[10px] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
                    <img src={step.image} alt={step.imageAlt ?? step.title} className="h-auto w-full rounded-[10px]" />
                    {step.imageCaption ? (
                      <p className="mt-3 text-base font-medium text-[#111111]">{step.imageCaption}</p>
                    ) : null}
                  </div>
                  {step.secondaryImage ? (
                    <div className="rounded-[10px] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
                      <img src={step.secondaryImage} alt={step.secondaryAlt ?? step.title} className="h-auto w-full rounded-[10px]" />
                      {step.secondaryCaption ? (
                        <p className="mt-3 text-base font-medium text-[#111111]">{step.secondaryCaption}</p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20">
          <div className={sectionWrap}>
            <div className="mx-auto mb-16 max-w-[760px] text-center">
              <h2 className="text-4xl font-semibold text-[#111111] md:text-[30px]">
                Tips on how to properly use the AzuWhat WhatsApp Automation extension
              </h2>
            </div>
            <div className="space-y-[70px]">
              {tips.map((tip, index) => {
                const hasImage = Boolean(tip.image);
                return (
                  <div key={tip.title} className={hasImage ? "grid gap-10 lg:grid-cols-[45%_55%] lg:items-start" : "w-full"}>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <StepIndicator index={index} />
                        <h3 className="text-2xl font-semibold text-[#111111]">{tip.title}</h3>
                      </div>
                      <p className="text-lg leading-8 text-[#4B5563]">{tip.description}</p>
                      {tip.buttons ? (
                        <div className="flex flex-wrap gap-3 pt-2">
                          {tip.buttons.map((label) => (
                            <span key={label} className="rounded-full border border-[#D1D5DB] bg-white px-5 py-2 text-base font-semibold text-[#111111]">
                              {label}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    {hasImage ? (
                      <div className="rounded-[10px] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
                        <img src={tip.image} alt={tip.title} className="h-auto w-full rounded-[10px]" />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Install;
