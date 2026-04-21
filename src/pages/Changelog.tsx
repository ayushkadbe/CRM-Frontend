import StaticInfoPage from "@/components/StaticInfoPage";

const Changelog = () => {
  return (
    <StaticInfoPage
      title="Changelog"
      description="Track notable product updates, performance improvements, and fixes."
      sections={[
        {
          heading: "Recent Updates",
          body: [
            "Product releases are organized by date, including feature additions, behavior changes, and bug fixes.",
            "Each update includes summary context so teams can assess impact quickly."
          ]
        },
        {
          heading: "Release Rhythm",
          body: [
            "We ship incremental improvements regularly and publish major changes with supporting rollout notes.",
            "If an update requires action, guidance will be included in release details."
          ]
        }
      ]}
    />
  );
};

export default Changelog;
