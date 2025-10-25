import type { Job } from "@/lib/types";

const daysFromNow = (days: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

export const mockedJobs: Job[] = [
  {
    _id: "mock-virtual-client-assistant",
    title: "Virtual Client Assistant – Earn $250/Week",
    shortDescription:
      "Join a remote client support pod handling on-camera check-ins, inbox follow-up, and weekly task updates for founders.",
    description:
      "We’re hiring 10 motivated individuals to join our team as Client Assistants. This is a fully online position where you’ll assist with various client-related tasks and occasionally appear on camera. Full training will be provided — no prior experience required! You’ll manage quick client touchpoints, document task progress, and ensure briefing notes stay organized for the leadership team.",
    requirements: [
      "Native or near-native English communication skills",
      "Confidence appearing on camera when needed",
      "Stable internet connection",
      "Ability to follow instructions accurately"
    ],
    rating: 4.4,
    appliedCount: 92,
    expiresOn: daysFromNow(6)
  },
  {
    _id: "mock-youtube-comment-share",
    title: "YouTube Comment & Share Task – $2 Per Post",
    shortDescription:
      "Copy, post, and share pre-written YouTube comments in under two minutes per task for quick-turn micro gigs.",
    description:
      "We’re looking for a few reliable people to help with simple YouTube commenting and sharing tasks. You’ll copy and paste a short comment provided to you, post it, and share as instructed. Each task takes about two minutes and pays $2, with prompt payouts and ongoing task batches for consistent earners.",
    requirements: [
      "Active online daily with time for quick tasks",
      "Reliable internet connection",
      "Comfortable following step-by-step instructions",
      "Ideal for people seeking quick, supplemental cash"
    ],
    rating: 4.2,
    appliedCount: 147,
    expiresOn: daysFromNow(5)
  },
  {
    _id: "mock-executive-assistant",
    title: "Executive Virtual Assistant to CEO",
    shortDescription:
      "Coordinate calendars, investor updates, and global travel for a fast-scaling AI startup.",
    description:
      "Join a venture-backed AI company as the CEO's right hand. You'll own executive scheduling, prep board materials, manage investor communications, and ensure weekly priorities stay on track across distributed teams.",
    requirements: [
      "5+ years supporting C-level leaders remotely",
      "Expert in Notion, Linear, Slack, and Google Workspace",
      "Able to cover EST morning overlap",
      "Impeccable written communication and follow-through"
    ],
    rating: 4.9,
    appliedCount: 186,
    expiresOn: daysFromNow(10)
  },
  {
    _id: "mock-customer-experience",
    title: "Customer Experience Specialist (SaaS)",
    shortDescription:
      "Delight customers for a growing SaaS startup with proactive outreach and 24-hour response SLAs.",
    description:
      "Handle inbound support for a productivity SaaS used by thousands of creators. You'll triage tickets, spot churn signals, create help center content, and surface product feedback to the leadership team.",
    requirements: [
      "3+ years in customer support or success",
      "Confident recording Loom walkthroughs",
      "Experience with Intercom, HubSpot, and ClickUp",
      "Comfortable working US Pacific hours"
    ],
    rating: 4.7,
    appliedCount: 132,
    expiresOn: daysFromNow(11)
  },
  {
    _id: "mock-operations-partner",
    title: "Operations Partner for Remote Agency",
    shortDescription:
      "Streamline onboarding, billing, and reporting for a boutique content agency.",
    description:
      "Operate the engine room for a remote-first content agency. You'll standardize onboarding workflows, prepare weekly KPI snapshots, coordinate contractors, and keep billing reconciled through Stripe and QuickBooks.",
    requirements: [
      "Agency or consulting operations background",
      "Advanced Google Sheets and Airtable workflows",
      "Knows Zapier automation best practices",
      "Detail-obsessed and client facing"
    ],
    rating: 4.8,
    appliedCount: 94,
    expiresOn: daysFromNow(9)
  },
  {
    _id: "mock-project-coordinator",
    title: "Project Coordinator for Product Launches",
    shortDescription:
      "Plan launch timelines, collect assets, and keep stakeholders aligned for a consumer app.",
    description:
      "Work with the growth team to orchestrate product launches. You'll manage Asana boards, chase deliverables, QA landing pages, and support weekly launch reviews across marketing, product, and engineering.",
    requirements: [
      "Experience running projects in Asana or Monday.com",
      "Clear communicator across time zones",
      "Comfortable owning checklists and meeting notes",
      "Understands agile release cadences"
    ],
    rating: 4.8,
    appliedCount: 141,
    expiresOn: daysFromNow(12)
  },
  {
    _id: "mock-email-marketing-specialist",
    title: "Email Marketing Specialist (Lifecycle)",
    shortDescription:
      "Build Klaviyo flows and weekly campaigns for a DTC wellness brand.",
    description:
      "Own lifecycle execution: segment the list, draft copy, coordinate creative, launch campaigns, and report on performance. You’ll partner closely with the founder to test offers and improve retention.",
    requirements: [
      "2+ years in Klaviyo or Braze",
      "Strong copywriting examples",
      "Understands deliverability best practices",
      "Comfortable with A/B testing"
    ],
    rating: 4.6,
    appliedCount: 118,
    expiresOn: daysFromNow(8)
  },
  {
    _id: "mock-community-manager",
    title: "Community Manager for Web3 Collective",
    shortDescription:
      "Host weekly AMAs, moderate Discord, and grow community engagement.",
    description:
      "Lead day-to-day community ops: ship event recaps, filter member questions, coordinate moderators, and surface insights to the leadership team.",
    requirements: [
      "Passionate about Web3 ecosystems",
      "Experience moderating Discord or Circle",
      "Comfortable hosting live audio/video sessions",
      "Understands community analytics"
    ],
    rating: 4.5,
    appliedCount: 87,
    expiresOn: daysFromNow(13)
  },
  {
    _id: "mock-data-entry-analyst",
    title: "Data Entry Analyst (Financial Ops)",
    shortDescription:
      "Clean and classify inbound invoices for a global SaaS finance team.",
    description:
      "Review and categorize invoices, match purchase orders, reconcile vendor data, and maintain accurate monthly records in Airtable and NetSuite.",
    requirements: [
      "Meticulous attention to detail",
      "Proficient with Google Sheets formulas",
      "Prior accounting or finance support experience",
      "Comfortable handling sensitive data"
    ],
    rating: 4.9,
    appliedCount: 203,
    expiresOn: daysFromNow(7)
  },
  {
    _id: "mock-ecommerce-ops",
    title: "E-commerce Operations Assistant",
    shortDescription:
      "Manage Shopify orders, customer inquiries, and supplier coordination.",
    description:
      "Support a seven-figure Shopify brand with order reconciliation, returns processing, supply chain updates, and weekly KPI tracking.",
    requirements: [
      "Hands-on with Shopify Admin and Gorgias",
      "Understands 3PL coordination",
      "Able to draft SOPs and update playbooks",
      "Flexible with US and EU customer hours"
    ],
    rating: 4.7,
    appliedCount: 156,
    expiresOn: daysFromNow(14)
  },
  {
    _id: "mock-personal-assistant",
    title: "Personal Assistant for Digital Nomad Founder",
    shortDescription:
      "Handle logistics, bookings, and inbox triage for a travelling CEO.",
    description:
      "Own calendar control, plan multi-leg travel, research experiences, manage personal purchases, and streamline the founder’s inbox and WhatsApp communications.",
    requirements: [
      "World-class travel planning ability",
      "Understands international time zones",
      "Comfortable working async with daily standups",
      "Experience using TripActions or similar"
    ],
    rating: 4.8,
    appliedCount: 174,
    expiresOn: daysFromNow(10)
  },
  {
    _id: "mock-podcast-producer",
    title: "Podcast Production Assistant",
    shortDescription:
      "Research guests, coordinate recordings, and publish weekly show notes.",
    description:
      "Keep a tech podcast running smoothly: prep briefing docs, schedule recordings, edit audio markers, upload to hosting platforms, and craft newsletter summaries.",
    requirements: [
      "Experience with Riverside or SquadCast",
      "Basic audio editing (Descript preferred)",
      "Strong writing and storytelling skills",
      "Comfortable managing multiple stakeholders"
    ],
    rating: 4.6,
    appliedCount: 109,
    expiresOn: daysFromNow(11)
  },
  {
    _id: "mock-hr-onboarding",
    title: "HR Onboarding Coordinator",
    shortDescription:
      "Streamline onboarding packets, payroll setup, and benefits enrollment.",
    description:
      "Support the people team with new hire checklists, welcome emails, document collection, and HRIS data entry across Deel and Rippling.",
    requirements: [
      "Prior HR coordinator experience",
      "Understands onboarding compliance",
      "Friendly, proactive communication style",
      "Available during US business hours"
    ],
    rating: 4.8,
    appliedCount: 121,
    expiresOn: daysFromNow(12)
  },
  {
    _id: "mock-sales-assistant",
    title: "Sales Operations Assistant",
    shortDescription:
      "Keep CRM hygiene pristine and prep sales collateral for demos.",
    description:
      "Log notes, update Salesforce opportunities, prepare quotes, and chase renewals for an enterprise AI platform.",
    requirements: [
      "1-2 years in a SaaS sales support role",
      "Comfortable with Salesforce or HubSpot",
      "Understands MEDDIC and pipeline stages",
      "Excel/Sheets skills for forecast exports"
    ],
    rating: 4.7,
    appliedCount: 138,
    expiresOn: daysFromNow(9)
  },
  {
    _id: "mock-client-success",
    title: "Client Success Coordinator",
    shortDescription:
      "Own onboarding check-ins and deliverable tracking for marketing retainers.",
    description:
      "Interface with agency clients, schedule strategy calls, collect assets, and ensure deliverables ship on time with status dashboards.",
    requirements: [
      "Agency account management experience",
      "Comfortable in ClickUp and Slack",
      "Excellent written follow-up",
      "Understands marketing terminology"
    ],
    rating: 4.6,
    appliedCount: 115,
    expiresOn: daysFromNow(13)
  },
  {
    _id: "mock-bookkeeping",
    title: "Virtual Bookkeeping Assistant",
    shortDescription:
      "Reconcile accounts, prepare monthly reports, and manage receipts.",
    description:
      "Support a portfolio of startups: categorize transactions, reconcile bank feeds, maintain clean ledgers, and prep monthly financial snapshots.",
    requirements: [
      "QuickBooks Online or Xero certified",
      "Understands accrual vs cash accounting",
      "Able to coordinate with CPA partners",
      "High level of confidentiality"
    ],
    rating: 4.9,
    appliedCount: 210,
    expiresOn: daysFromNow(14)
  },
  {
    _id: "mock-content-calendar",
    title: "Content Calendar Assistant",
    shortDescription:
      "Plan social content, coordinate creatives, and publish in Later.",
    description:
      "Partner with the marketing lead to ideate weekly campaigns, schedule social posts, track engagement, and repurpose top-performing content.",
    requirements: [
      "Hands-on with Later or Buffer",
      "Sharp copy editing skills",
      "Understands brand voice guidelines",
      "Comfortable with Canva templates"
    ],
    rating: 4.5,
    appliedCount: 98,
    expiresOn: daysFromNow(8)
  },
  {
    _id: "mock-video-editor",
    title: "Video Editing & Captioning Assistant",
    shortDescription:
      "Turn raw footage into short-form clips with captions and frames.",
    description:
      "Work with a creator collective to edit 5-7 short-form clips per week, add captions, brand frames, and prep exports for TikTok, Reels, and YouTube Shorts.",
    requirements: [
      "Proficient in CapCut or Premiere",
      "Understands social pacing & hooks",
      "Can batch edits and manage feedback",
      "Strong sense of visual storytelling"
    ],
    rating: 4.7,
    appliedCount: 162,
    expiresOn: daysFromNow(10)
  },
  {
    _id: "mock-lifecycle-specialist",
    title: "Customer Lifecycle Assistant",
    shortDescription:
      "Monitor NPS, build surveys, and trigger win-back sequences.",
    description:
      "Own customer feedback loops: build Typeform surveys, sync insights to Airtable, tag users in Intercom, and trigger automated win-back journeys.",
    requirements: [
      "Lifecycle automation background",
      "Experience with Intercom or Customer.io",
      "Strong analytical mindset",
      "Comfortable presenting insights"
    ],
    rating: 4.6,
    appliedCount: 104,
    expiresOn: daysFromNow(11)
  },
  {
    _id: "mock-research-analyst",
    title: "Market Research Analyst (Virtual)",
    shortDescription:
      "Pull competitive insights and synthesize findings for strategy decks.",
    description:
      "Support the strategy team with desk research, spreadsheet models, and concise briefs for executive presentations.",
    requirements: [
      "Experience with primary & secondary research",
      "Advanced Sheets or Excel skills",
      "Excellent synthesis and writing",
      "Understands B2B SaaS ecosystems"
    ],
    rating: 4.8,
    appliedCount: 167,
    expiresOn: daysFromNow(12)
  },
  {
    _id: "mock-product-ops",
    title: "Product Operations Coordinator",
    shortDescription:
      "Manage release notes, beta feedback, and backlog grooming rituals.",
    description:
      "Work with product managers to run sprint standups, clean up Jira boards, gather user feedback, and publish weekly release notes.",
    requirements: [
      "Experience in product ops or agile teams",
      "Comfortable facilitating meetings",
      "Understands Jira and Confluence",
      "Excellent documentation habits"
    ],
    rating: 4.7,
    appliedCount: 135,
    expiresOn: daysFromNow(14)
  },
  {
    _id: "mock-event-coordinator",
    title: "Virtual Event Coordinator",
    shortDescription:
      "Plan webinars, prep speakers, and manage attendee follow-up.",
    description:
      "Own the webinar calendar: produce run-of-show docs, coordinate speakers, build registration pages, monitor chat, and send post-event recaps.",
    requirements: [
      "Experience with Zoom Events or Hopin",
      "Detail-oriented and calm under pressure",
      "Strong copywriting for invites",
      "Comfortable analyzing event metrics"
    ],
    rating: 4.6,
    appliedCount: 124,
    expiresOn: daysFromNow(9)
  }
];

export function findMockJobById(id: string) {
  return mockedJobs.find((job) => job._id === id) ?? null;
}
