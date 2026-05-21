import type { Category } from "../core/types.js";

export const categories: Category[] = [
  {
    id: "email-marketing-free-tier",
    name: "Email marketing free-tier pressure",
    category: "Email marketing / newsletter tools",
    publishabilityScore: 72,
    claimBoundary:
      "One confirmed official dated free-tier reduction and one triangulated Mailchimp reduction. Do not claim a category-wide shrinkage index.",
    firstSegment:
      "Small newsletters, creators, local businesses, and agencies validating lists between 500 and 1,000 subscribers.",
    safeUse:
      "Use MailerLite as the first client-ready migration moment after source review. Treat Mailchimp as triangulated until dated official or archived evidence is captured.",
    unsafeClaims: [
      "Do not say all email marketing free tiers are shrinking.",
      "Do not present Mailchimp's reported reduction as confirmed without dated official or archived evidence.",
      "Do not imply current constraints are recent changes.",
    ],
    nextEvidenceActions: [
      "Archive the MailerLite official source before publishing.",
      "Capture official or archived before/after evidence for Mailchimp.",
      "Collect more public reaction evidence only after source labels are clear.",
    ],
    evidenceRows: [
      {
        tool: "MailerLite",
        status: "Confirmed change",
        strength: "Strong",
        sourceStatus: "official_dated_change",
        evidence:
          "Official MailerLite help states the Free plan subscriber limit changes from 1,000 total subscribers to 500 starting September 23, 2025.",
        angle:
          "Keep the first 1,000 subscribers moving without hitting a free-plan sending lock.",
        score: 82,
        urls: [
          "https://www.mailerlite.com/help/free-plan-update-faq",
          "https://www.mailerlite.com/pricing",
        ],
        beforeValue: "Free plan allowed 1,000 total subscribers",
        afterValue: "Free plan allows 500 total subscribers starting 2025-09-23",
        affectedSegment:
          "Small newsletters, creators, local businesses, and agencies testing client lists between 500 and 1,000 subscribers.",
        whyItMatters:
          "Users who built early newsletter growth around the previous 1,000-subscriber free limit face a forced decision once they cross 500 subscribers.",
      },
      {
        tool: "Mailchimp",
        status: "Triangulated change",
        strength: "Medium-high",
        sourceStatus: "third_party_reported",
        evidence:
          "Official pages list Free at 250 contacts and 500 sends. Third-party reporting points to a 500-to-250 reduction, but a Mailchimp-dated notice is still needed.",
        angle:
          "If 250 contacts is too small to validate the channel, compare alternatives before building the first list.",
        score: 74,
        urls: [
          "https://mailchimp.com/pricing/marketing/",
          "https://mailchimp.com/help/about-mailchimp-pricing-plans/",
        ],
      },
    ],
    reactionRows: [
      {
        source: "Reddit r/Emailmarketing",
        status: "Alternative search",
        evidence:
          "Users around the MailerLite 500-subscriber threshold publicly asked for alternatives and migration guidance.",
        implication:
          "The pack should include a migration checklist, not only an alternative landing page.",
        url: "https://www.reddit.com/r/Emailmarketing/comments/1n7ff8m/mailerlite_alternatives_only_500_subs_now/",
      },
    ],
  },
  {
    id: "forms-surveys-free-limits",
    name: "Forms and surveys free-response limits",
    category: "Forms / survey builders",
    publishabilityScore: 74,
    claimBoundary:
      "Typeform has an official community before/after source for old Free 100 responses/month vs new/current Free 10 responses/month. Jotform remains current-state submission-cap pressure.",
    firstSegment:
      "Growth teams and agencies running live lead forms or surveys that need 50 to 500 responses before budget confidence exists.",
    safeUse:
      "Use Typeform for a bounded free-tier shrinkage campaign; use Jotform as current-state pressure.",
    unsafeClaims: [
      "Do not say the Typeform change happened recently.",
      "Do not say Jotform recently reduced limits without dated proof.",
    ],
    nextEvidenceActions: [
      "Archive the Typeform plan-change guide.",
      "Capture current Typeform pricing and Free plan help pages.",
      "Watch for response-cap and branding changes.",
    ],
    evidenceRows: [
      {
        tool: "Typeform",
        status: "Dated free-plan shrinkage",
        strength: "Strong",
        sourceStatus: "official_dated_change",
        evidence:
          "Typeform's official community guide says the new Free plan collects 10 responses per month whereas the old Free plan allowed 100 responses.",
        angle:
          "A Typeform alternative for teams whose first real campaign needs more than 10 responses before paying.",
        score: 84,
        urls: [
          "https://community.typeform.com/typeform-guides-19/what-you-need-to-know-about-switching-to-a-new-typeform-pricing-plan-2111",
          "https://help.typeform.com/hc/en-us/articles/360032972852-Free-plan",
        ],
        beforeValue: "Old Free plan allowed 100 responses per month",
        afterValue: "New/current Free plan allows 10 responses per month",
        affectedSegment:
          "Growth agencies, freelancers, and SaaS teams running lead forms or surveys that need more than 10 responses before a paid upgrade is justified.",
        whyItMatters:
          "A 10-response cap can appear only after a real campaign starts collecting leads, making the pain urgent and operational.",
      },
      {
        tool: "Jotform",
        status: "Current submission cap",
        strength: "Medium",
        sourceStatus: "official_current",
        evidence:
          "Official Jotform help says the Starter Free plan includes 5 active forms and 100 monthly submissions.",
        angle:
          "A Jotform alternative for teams that hit 100 monthly submissions before they are ready for a full paid upgrade.",
        score: 68,
        urls: ["https://www.jotform.com/help/does-jotform-offer-a-free-trial/"],
      },
    ],
    reactionRows: [],
  },
  {
    id: "website-builder-cms-limits",
    name: "Website builder and no-code packaging pressure",
    category: "Website builders / no-code tools",
    publishabilityScore: 79,
    claimBoundary:
      "Webflow has an official May 2026 pricing update with Business-to-Premium bandwidth transition details. Non-Webflow vendors are monitor rows.",
    firstSegment:
      "Agencies managing CMS-heavy marketing sites where bandwidth, CMS limits, and add-ons affect client margins.",
    safeUse:
      "Use Webflow for bandwidth/add-on migration work. Keep other vendors as monitoring context.",
    unsafeClaims: [
      "Do not claim all website builders raised prices.",
      "Do not claim Webflow customers are churning without reaction evidence.",
    ],
    nextEvidenceActions: [
      "Archive Webflow's May 2026 pricing update.",
      "Capture current plan pages for Webflow, Wix, Squarespace, and Framer.",
    ],
    evidenceRows: [
      {
        tool: "Webflow",
        status: "Official bandwidth/package transition",
        strength: "Strong",
        sourceStatus: "official_dated_change",
        evidence:
          "Webflow's official May 2026 pricing update describes Business-plan bandwidth moving from 100GB to 50GB under the Site plan transition, with add-ons for eligible high-usage sites.",
        angle:
          "A Webflow alternative for agencies that need predictable CMS hosting and bandwidth margins.",
        score: 79,
        urls: ["https://help.webflow.com/hc/en-us/articles/51059955082387"],
        beforeValue: "Business plan bandwidth included 100GB",
        afterValue: "Transition describes 50GB under the Site plan with add-ons for higher usage",
        affectedSegment:
          "Web design agencies and no-code studios managing higher-traffic CMS sites for clients.",
        whyItMatters:
          "Bandwidth and add-on economics can turn a client site from fixed-margin delivery into recurring cost uncertainty.",
      },
    ],
    reactionRows: [],
  },
  {
    id: "helpdesk-ai-resolution-pricing",
    name: "Helpdesk AI resolution pricing",
    category: "Helpdesk / live chat tools",
    publishabilityScore: 80,
    claimBoundary:
      "Zendesk has an official dated AI usage-unit transition. Intercom is current-state outcome pricing evidence.",
    firstSegment:
      "Support teams evaluating AI automation costs before bot usage reaches overage territory.",
    safeUse:
      "Use Zendesk for a bounded AI usage-pricing transition memo. Use Intercom as current-state comparison context.",
    unsafeClaims: [
      "Do not claim all helpdesk AI pricing is a hidden tax.",
      "Do not compare resolution definitions without preserving each vendor's counting rules.",
    ],
    nextEvidenceActions: [
      "Capture Zendesk transition docs and Intercom Fin outcome docs.",
      "Add Freshdesk and Help Scout rows before broad category publishing.",
    ],
    evidenceRows: [
      {
        tool: "Zendesk",
        status: "Confirmed AI usage unit transition",
        strength: "Strong",
        sourceStatus: "official_dated_change",
        evidence:
          "Official Zendesk help says AI agent pricing moved from Answer Bot resolution and MAU usage packages to automated resolutions, with transition beginning November 6, 2024 for affected users.",
        angle:
          "A Zendesk alternative for teams that need predictable AI support automation costs before bot usage reaches overage territory.",
        score: 80,
        urls: [
          "https://support.zendesk.com/hc/en-us/articles/6931689272090-Moving-to-automated-resolutions-from-existing-pricing-plans",
        ],
        beforeValue: "Answer Bot resolution and MAU usage packages",
        afterValue: "Automated resolutions as AI agent usage unit beginning 2024-11-06 for affected accounts",
        affectedSegment:
          "Support teams using bots or AI agents who need to forecast automation costs before wider deployment.",
        whyItMatters:
          "Resolution-based pricing moves the buyer's question from seat count to usage governance.",
      },
    ],
    reactionRows: [],
  },
  {
    id: "project-management-free-collaboration-limits",
    name: "Project management free collaboration limits",
    category: "Project management tools",
    publishabilityScore: 77,
    claimBoundary:
      "Asana has historical filing evidence that Basic served teams up to 15 people and current official pages that limit free collaboration to two users.",
    firstSegment:
      "Small agencies and founder-led teams that start client operations in a free project workspace.",
    safeUse:
      "Use Asana for a bounded historical/current free collaboration memo.",
    unsafeClaims: [
      "Do not say Asana's 15-to-2 user shift happened recently without a dated notice.",
      "Do not claim ClickUp or Notion recently reduced limits without dated evidence.",
    ],
    nextEvidenceActions: [
      "Capture current Asana Personal/pricing pages and the historical filing.",
      "Find an exact dated Asana plan-change notice.",
    ],
    evidenceRows: [
      {
        tool: "Asana",
        status: "Historical free collaboration shrinkage",
        strength: "Strong",
        sourceStatus: "archived_before_after",
        evidence:
          "Asana's 2020 SEC filing says it offered free Basic for teams up to 15 people. Current Asana Personal/pricing pages describe the free plan as for one or two people.",
        angle:
          "An Asana alternative for small teams that need a shared project workspace for 3 to 15 collaborators before paid seats make sense.",
        score: 85,
        urls: ["https://asana.gcs-web.com/node/7706/html", "https://asana.com/pricing"],
        beforeValue: "Free Basic for teams up to 15 people",
        afterValue: "Current free Personal path is for one or two people",
        affectedSegment:
          "Small agencies, nonprofits, and founder-led teams needing 3 to 15 collaborators.",
        whyItMatters:
          "Project tools become sticky after several collaborators build real habits; a two-person boundary can force a paid decision early.",
      },
    ],
    reactionRows: [],
  },
  {
    id: "smb-crm-seat-contact-limits",
    name: "SMB CRM seat and contact limits",
    category: "SMB CRM",
    publishabilityScore: 78,
    claimBoundary:
      "HubSpot has a 2024 pricing announcement referencing five Free users and current official CRM copy listing up to two users and 1,000 contacts.",
    firstSegment:
      "Founder-led SaaS, consultants, and small agencies that need more than a solo CRM before paid seats make sense.",
    safeUse:
      "Use HubSpot for a bounded historical/current Free CRM seat-limit memo.",
    unsafeClaims: [
      "Do not say the five-to-two shift happened on a specific date unless a dated plan-change notice is captured.",
      "Do not mix free service limits and paid seat definitions without explaining plan context.",
    ],
    nextEvidenceActions: [
      "Capture HubSpot current free CRM page and 2024 pricing-model announcement.",
      "Capture Capsule, Zoho, Pipedrive, and Freshsales constraints.",
    ],
    evidenceRows: [
      {
        tool: "HubSpot",
        status: "Historical/current Free CRM seat limit",
        strength: "Strong",
        sourceStatus: "archived_before_after",
        evidence:
          "HubSpot's 2024 pricing-model announcement referenced five users included at Free tier. Current official CRM copy says free CRM tools include up to two users and 1,000 contacts.",
        angle:
          "A HubSpot alternative for small SaaS teams that need a shared CRM workspace before paid seats make economic sense.",
        score: 84,
        urls: [
          "https://www.hubspot.com/products/crm",
          "https://www.hubspot.com/company-news/announcing-upcoming-changes-to-hubspots-pricing",
        ],
        beforeValue: "Five users included at Free tier according to 2024 pricing announcement",
        afterValue: "Current free CRM tools list up to two users and 1,000 contacts",
        affectedSegment:
          "Founder-led SaaS teams, consultants, and small agencies that want shared CRM visibility before committing to paid seats.",
        whyItMatters:
          "CRM adoption starts as a shared operating habit; a small free workspace creates a clear migration and seat-cost calculator opportunity.",
      },
    ],
    reactionRows: [],
  },
];

export function findCategory(idOrName: string | undefined) {
  if (!idOrName) return undefined;
  const normalized = idOrName.toLowerCase();
  return categories.find(
    (category) =>
      category.id.toLowerCase().includes(normalized) ||
      category.name.toLowerCase().includes(normalized) ||
      category.category.toLowerCase().includes(normalized)
  );
}
