import StaticInfoPage from "@/components/StaticInfoPage";

const Support = () => {
  return (
    <StaticInfoPage
      title="Support"
      description="Get help with onboarding, campaign setup, troubleshooting, and account operations."
      sections={[
        {
          heading: "How to Get Help",
          body: [
            "Share your issue context, impacted workflows, and screenshots where relevant to speed up resolution.",
            "We prioritize requests based on production impact and account plan."
          ]
        },
        {
          heading: "Support Scope",
          body: [
            "Support includes product guidance, known issue workarounds, and platform configuration assistance.",
            "Implementation strategy and advanced custom solutions can be handled through dedicated engagement."
          ]
        }
      ]}
    />
  );
};

export default Support;
