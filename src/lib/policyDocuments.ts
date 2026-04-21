import aboutUsPolicy from "../../landing_page_policies/AboutUs.md?raw";
import cookiePolicy from "../../landing_page_policies/CookiePolicy.md?raw";
import disclaimer from "../../landing_page_policies/Disclaimer.md?raw";
import privacyPolicy from "../../landing_page_policies/PrivacyPolicy.md?raw";
import privacyPolicyCommitment from "../../landing_page_policies/PrivacyPolicyCommitment.md?raw";
import termsAndConditions from "../../landing_page_policies/Terms&Conditions.md?raw";
import bestPractices from "../../extension_policies/Best_Practices.md?raw";
import disclosureMatrix from "../../extension_policies/Disclosure_Matrix.md?raw";
import enforcementReadinessRunbook from "../../extension_policies/Enforcement_Readiness_Runbook.md?raw";
import programPolicies from "../../extension_policies/Program_Policies.md?raw";
import reviewerSubmissionPack from "../../extension_policies/Reviewer_Submission_Pack.md?raw";
import dataUsage from "../../extension_policies/DataUsage.md?raw";
import extensionPrivacyPolicy from "../../extension_policies/PrivacyPolicy.md?raw";

export type PolicyDocument = {
  category: "landing-page-policies" | "extension-policies";
  slug: string;
  fileName: string;
  content: string;
};

export const policyDocuments: PolicyDocument[] = [
  {
    category: "landing-page-policies",
    slug: "about-us",
    fileName: "AboutUs.md",
    content: aboutUsPolicy,
  },
  {
    category: "landing-page-policies",
    slug: "cookie-policy",
    fileName: "CookiePolicy.md",
    content: cookiePolicy,
  },
  {
    category: "landing-page-policies",
    slug: "disclaimer",
    fileName: "Disclaimer.md",
    content: disclaimer,
  },
  {
    category: "landing-page-policies",
    slug: "privacy-policy",
    fileName: "PrivacyPolicy.md",
    content: privacyPolicy,
  },
  {
    category: "landing-page-policies",
    slug: "privacy-policy-commitment",
    fileName: "PrivacyPolicyCommitment.md",
    content: privacyPolicyCommitment,
  },
  {
    category: "landing-page-policies",
    slug: "terms-and-conditions",
    fileName: "Terms&Conditions.md",
    content: termsAndConditions,
  },
  {
    category: "extension-policies",
    slug: "best-practices",
    fileName: "Best_Practices.md",
    content: bestPractices,
  },
  {
    category: "extension-policies",
    slug: "disclosure-matrix",
    fileName: "Disclosure_Matrix.md",
    content: disclosureMatrix,
  },
  {
    category: "extension-policies",
    slug: "enforcement-readiness-runbook",
    fileName: "Enforcement_Readiness_Runbook.md",
    content: enforcementReadinessRunbook,
  },
  {
    category: "extension-policies",
    slug: "program-policies",
    fileName: "Program_Policies.md",
    content: programPolicies,
  },
  {
    category: "extension-policies",
    slug: "reviewer-submission-pack",
    fileName: "Reviewer_Submission_Pack.md",
    content: reviewerSubmissionPack,
  },
  {
    category: "extension-policies",
    slug: "data-usage",
    fileName: "DataUsage.md",
    content: dataUsage,
  },
  {
    category: "extension-policies",
    slug: "privacy-policy",
    fileName: "PrivacyPolicy.md",
    content: extensionPrivacyPolicy,
  },
];

export const policyDocumentMap = new Map(
  policyDocuments.map((doc) => [`${doc.category}/${doc.slug}`, doc]),
);

export const getPolicyDocument = (category: string | undefined, slug: string | undefined) =>
  category && slug ? policyDocumentMap.get(`${category}/${slug}`) : undefined;

export const getPolicyDocumentsByCategory = (category: PolicyDocument["category"]) =>
  policyDocuments.filter((doc) => doc.category === category);

export const getDocumentHeading = (content: string) => {
  const firstHeading = content.split(/\r?\n/).find((line) => line.startsWith("# "));
  return firstHeading ? firstHeading.slice(2).trim() : "";
};

export const formatDocumentName = (value: string) =>
  value
    .replace(/\.md$/i, "")
    .replace(/_/g, " ")
    .replace(/&/g, " & ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
