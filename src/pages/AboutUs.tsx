import StaticInfoPage from "@/components/StaticInfoPage";

const AboutUs = () => {
  return (
    <StaticInfoPage
      title="About AzuWhat"
      description="AzuWhat is built by Azumary to make WhatsApp Web faster to operate for businesses, marketers, and professionals who repeat the same manual actions every day."
      sections={[
        {
          heading: "What AzuWhat Does",
          body: [
            "AzuWhat is a browser extension for WhatsApp Web.",
            "It helps users automate repetitive workflows such as sending personalized bulk messages, adding contacts from structured lists, reusing message templates, and managing runs with better control.",
            "The goal is simple: reduce manual effort without making the workflow harder to understand.",
          ],
        },
        {
          heading: "Who It Is For",
          body: [
            "AzuWhat is designed for founders, sales teams, marketers, agencies, recruiters, operators, and small businesses that use WhatsApp as part of their outreach or communication workflow.",
            "If your work involves repeating the same WhatsApp setup steps over and over, AzuWhat is built for that use case.",
          ],
        },
        {
          heading: "How We Think About Automation",
          body: [
            "We believe automation should stay transparent, user-initiated, and easy to control.",
            "That is why AzuWhat focuses on guided workflows, reusable templates, run confirmation, and safety controls instead of hidden background behavior.",
            "The product is meant to save time while keeping the user in control of what runs and when.",
          ],
        },
        {
          heading: "Built by Azumary",
          body: [
            "AzuWhat is an independent product by Azumary.",
            "Azumary builds practical software and workflow systems that remove repetitive operational work and make execution simpler.",
          ],
        },
        {
          heading: "Important Note",
          body: [
            "AzuWhat is not affiliated with, endorsed by, or sponsored by WhatsApp, Facebook, or Meta.",
            "WhatsApp is a trademark of Meta Platforms, Inc.",
          ],
        },
      ]}
    />
  );
};

export default AboutUs;
