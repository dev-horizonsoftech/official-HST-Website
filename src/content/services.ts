import type { Link, PageMeta, RichText, Service } from "./types";

/** Copy: docs/copy/services.md. Order here sets index numerals and markers. */

const bookACall: Link = { label: "Book a call", href: "/contact" };

/**
 * docs/copy/services.md: "[confirm: sponsor confirms the engagement steps match
 * how Horizon delivers] applies to every service below". Until the sponsor
 * confirms, every "How an engagement runs" section stays hidden. Delete this
 * note (or set it to undefined) to show all six.
 */
const engagementConfirm = "sponsor confirms the engagement steps match how Horizon delivers";

export const services: readonly Service[] = [
  {
    slug: "ai-strategy-consulting",
    order: 1,
    title: "AI Strategy & Consulting",
    summary: "Know which AI projects to fund and which to skip.",
    searchIntent: ["AI strategy consulting for enterprise", "AI readiness assessment"],
    meta: {
      title: "AI Strategy Consulting for Enterprises | Horizon",
      description:
        "A ranked list of AI projects with costs, owners and the reasons we left some out. Horizon Softech helps IT leaders decide before they build.",
      path: "/services/ai-strategy-consulting",
    },
    h1: "AI strategy that tells you what not to build",
    intro:
      "You have more AI ideas than budget, and every vendor says theirs is the one. We look at your data, systems and workflows and give you a short, ranked list of projects worth doing, with what each costs, who owns it and what has to be true before it starts. We also tell you which ideas to drop, and why.",
    capabilities: {
      heading: "What we do",
      items: [
        {
          title: "AI readiness review",
          body: "We check whether your data, security rules and team can support the projects you have in mind, and report what is missing.",
        },
        {
          title: "Use-case discovery",
          body: "We work with the people who do the job today to find tasks AI can take over or speed up.",
        },
        {
          title: "Business case per project",
          body: "We estimate cost, risk and expected return for each project so finance can review it.",
        },
        {
          title: "Governance basics",
          body: "We set practical rules for data handling, human review and testing, sized to your industry.",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Listen",
          body: "We interview the people who run the work and review the systems and data they depend on.",
        },
        { title: "Rank", body: "We score each idea on value, feasibility and how soon it pays off." },
        {
          title: "Hand over",
          body: "You get a plan with owners and cost ranges, and a readout for your leadership team.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "A ranked list of AI projects, with the reasons behind the order",
        "A list of projects we advise against, and why",
        "A readiness report on your data and systems",
        "A plan with owners and cost ranges that your leadership team can approve or reject",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "Do we need clean data before we start?",
          answer:
            "No. Part of the work is finding out how ready your data is. If it is not ready, the plan says what to fix first and what that costs.",
        },
        {
          question: "Will you recommend that we build with you?",
          answer:
            "Only where it makes sense. The plan is yours to take to any team, including your own, and it includes projects we advise against.",
        },
        {
          question: "Who from our side needs to be involved?",
          answer:
            "A sponsor who can decide, and the people who do the work being looked at. We keep their time requests small and specific.",
        },
        {
          question: "Is this only for large companies?",
          answer:
            "No. Mid-market teams often benefit most, because they have fewer people to spare on a project that does not pay off.",
        },
      ],
    },
    cta: { title: "Deciding where to start with AI?", action: bookACall },
  },
  {
    slug: "ai-application-development",
    order: 2,
    title: "AI Application Development",
    summary: "Get from a working demo to a system your staff rely on.",
    searchIntent: ["custom AI application development", "build RAG assistant", "LLM application in production"],
    meta: {
      title: "AI Application Development for Business | Horizon",
      description:
        "We build AI applications that run in production, tested on your own examples. Assistants, document processing and workflow automation from Horizon.",
      path: "/services/ai-application-development",
    },
    h1: "AI applications that hold up after the demo",
    intro:
      "A demo takes a weekend. A system your staff rely on needs testing, limits on what it can do, monitoring and a plan for when it is wrong. We build AI applications for one specific workflow at a time, test them against real examples from your work, and run them in your environment so your team can maintain them.",
    capabilities: {
      heading: "What we build",
      items: [
        {
          title: "Assistants that answer from your documents",
          body: "Staff or customers ask a question and get an answer drawn from your own policies and product material, with the source shown.",
        },
        {
          title: "Document and request processing",
          body: "AI reads incoming documents and requests, pulls out what matters and routes the exceptions to a person.",
        },
        {
          title: "Workflow automation with review",
          body: "Drafting, triage and data entry handled by AI, with people approving what carries risk.",
        },
        {
          title: "Testing and monitoring",
          body: "A test set built from your real cases, so quality is a score you can read and track after launch.",
        },
        {
          title: "Choice of model",
          body: "We pick the model for each task and keep it behind one interface, so you can change it later.",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Scope one workflow",
          body: "We pick one task that matters and agree how success will be measured before building.",
        },
        {
          title: "Build in your environment",
          body: "You see working software early, not slides, and you can try it with real cases.",
        },
        {
          title: "Test and hand over",
          body: "We run the test set, set limits and monitoring, document it and train your team.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "A working application running in your cloud account",
        "A test set and a baseline score for how well it performs",
        "Documentation and a runbook your team can follow",
        "Training for the people who will use it and the people who will maintain it",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "Which AI models do you use?",
          answer:
            "The one that fits the task, the data rules and the budget. We keep the model behind a single interface so changing it later is a small job.",
        },
        {
          question: "How do you handle wrong answers?",
          answer:
            "We test for them before launch, set limits on what the system may do, show sources, and route uncertain cases to a person.",
        },
        {
          question: "Can our data stay in our own environment?",
          answer: "Yes. We build in your environment by default and design around your data rules.",
        },
        {
          question: "Do you start with a pilot?",
          answer:
            "We start with one workflow, built to run in production. If it does not earn its place, you have learned that cheaply.",
        },
      ],
    },
    cta: { title: "Have a workflow in mind?", action: bookACall },
  },
  {
    slug: "data-engineering-analytics",
    order: 3,
    title: "Data Engineering & Analytics",
    summary: "Get data pipelines and metrics people trust.",
    searchIntent: ["data engineering consulting", "build a data pipeline and warehouse", "data readiness for AI"],
    meta: {
      title: "Data Engineering and Analytics Consulting | Horizon",
      description:
        "Data pipelines, a modeled warehouse and one definition of each metric. Horizon Softech builds the data foundation that reporting and AI need.",
      path: "/services/data-engineering-analytics",
    },
    h1: "Data your reports and your AI can rely on",
    intro:
      "Two reports give two different numbers. A pipeline broke last week and nobody noticed until a customer did. The AI project you want depends on data nobody has organized. We build the data layer under all of it: pipelines that bring your systems together, a model people can navigate, and checks that catch problems before they reach a dashboard.",
    capabilities: {
      heading: "What we do",
      items: [
        {
          title: "Pipelines from your systems",
          body: "We move data from your ERP, CRM and operational systems on a schedule, and monitor each load.",
        },
        {
          title: "A warehouse people can use",
          body: "We organize the data so analysts can answer questions without asking engineering.",
        },
        {
          title: "One definition per metric",
          body: "We define each business metric once, so every report uses the same number.",
        },
        {
          title: "Reports and dashboards",
          body: "Dashboards built for the people who read them, starting with the questions leadership asks most.",
        },
        {
          title: "Checks on the data itself",
          body: "Tests and alerts that flag missing, late or odd data before it spreads.",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Map",
          body: "We list your data sources, who owns each one, and the questions the business needs answered.",
        },
        {
          title: "Build the first area",
          body: "We start with the area where better data matters most and finish it, including documentation.",
        },
        {
          title: "Extend",
          body: "We add areas one at a time, with the same checks and documentation each time.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "Pipelines running in production, with monitoring",
        "A documented data model and a list of metric definitions",
        "Dashboards for the first business area",
        "Data quality checks that alert the right person",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "Do we need a data warehouse for AI?",
          answer:
            "Not always. It depends on the project. We tell you what the project needs and avoid building more than that.",
        },
        {
          question: "Which tools do you use?",
          answer:
            "We work with the platform you already have where we can, and recommend a change only when it solves a problem you have.",
        },
        {
          question: "Can you fix our reports without rebuilding everything?",
          answer: "Often, yes. We start by finding why the numbers disagree and fix that first.",
        },
        {
          question: "How do you handle sensitive data?",
          answer:
            "We work inside your access rules and keep sensitive fields out of places they do not need to be.",
        },
      ],
    },
    cta: { title: "Reports that disagree? Data not ready?", action: bookACall },
  },
  {
    slug: "cloud-application-modernization",
    order: 4,
    title: "Cloud & Application Modernization",
    summary: "Move the systems your business runs on, one at a time.",
    searchIntent: [
      "application modernization services",
      "cloud migration consulting",
      "legacy system modernization",
    ],
    meta: {
      title: "Cloud and Application Modernization | Horizon",
      description:
        "Move legacy systems to modern platforms one at a time, with a way back at each step. Horizon Softech plans, migrates and supports them.",
      path: "/services/cloud-application-modernization",
    },
    h1: "Modernize the system your business runs on, without a big-bang cutover",
    intro:
      "The system that runs a critical process is old, costly to change and hard to staff. Replacing it all at once is too risky, and leaving it alone gets riskier every year. We move it in pieces, in an order based on risk and payoff, with a way back at every step, and we leave you with the tooling and documentation to keep going.",
    capabilities: {
      heading: "What we do",
      items: [
        {
          title: "Cloud migration",
          body: "We move workloads one at a time, with a rollback plan for each move.",
        },
        {
          title: "Rebuilding aging applications",
          body: "We rebuild an application piece by piece on a maintainable stack, and check each piece against how the old one behaves.",
        },
        {
          title: "Delivery pipelines",
          body: "Automated build, test and release, so later changes ship faster and with fewer surprises.",
        },
        {
          title: "Monitoring and runbooks",
          body: "You can see how the system is doing and your team knows what to do when it is not.",
        },
        {
          title: "Ongoing support",
          body: "We can keep running what we move for as long as you want us to.",
          confirm: "managed support is offered and what it includes",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Inventory",
          body: "We list your systems and what depends on what, then rank them by risk and payoff.",
        },
        {
          title: "Move the first one",
          body: "We start with a system that proves the method without putting the business at risk.",
        },
        {
          title: "Repeat",
          body: "We write down what we learned, so each later move is cheaper and calmer than the first.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "Systems running on a platform you can maintain and staff",
        "Automated build and release in place",
        "Monitoring and runbooks your team uses",
        "A ranked plan for the systems still to move",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "Do we have to move everything to the cloud?",
          answer: "No. Some systems should stay where they are. The inventory tells you which and why.",
        },
        {
          question: "How do you avoid downtime?",
          answer:
            "We move in stages, run old and new side by side where we can, and agree the rollback before each step.",
        },
        {
          question: "Can you take over support after the move?",
          answer:
            "Yes, if you want that. You can also take it in house, and we will document what your team needs.",
          confirm: "support offer",
        },
        {
          question: "Which cloud do you work with?",
          answer: [
            "The one you use or have chosen. We do not push a provider.",
            { value: null, confirm: "which providers Horizon works with, to list them here" },
          ],
        },
      ],
    },
    cta: { title: "Have a system you are afraid to touch?", action: bookACall },
  },
  {
    slug: "custom-software-development",
    order: 5,
    title: "Custom Software Development",
    summary: "Software built around how your teams work.",
    searchIntent: [
      "custom software development company",
      "build a customer portal",
      "custom web and mobile app development",
    ],
    meta: {
      title: "Custom Software Development | Horizon Softech",
      description:
        "Customer portals, internal tools and web and mobile apps built around your workflow, with the code and documentation handed over to you.",
      path: "/services/custom-software-development",
    },
    h1: "Software built around your workflow",
    intro:
      "Your team runs a process on spreadsheets, email and workarounds because no product quite fits. We design and build the portal, application or mobile app around how the work is actually done, and hand you the code, documentation and tests so you are not tied to us.",
    capabilities: {
      heading: "What we build",
      items: [
        {
          title: "Web applications and portals",
          body: "Customer portals, internal tools and partner sites with sign-in and permissions that match your rules.",
        },
        { title: "Mobile apps", body: "iOS and Android apps for staff or customers." },
        {
          title: "Connections to your systems",
          body: "Clean links between the new software and the ERP, CRM or other systems it must work with.",
        },
        {
          title: "Design with the people who use it",
          body: "We sketch and test screens with real users before we write the code.",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Design",
          body: "We map the workflow and show you clickable screens first, when changes are cheap.",
        },
        {
          title: "Build",
          body: "You see working releases on a test site, and your team can try each one.",
        },
        {
          title: "Launch and hand over",
          body: "We roll it out, train your team, and give you the source code, documentation and automated tests.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "A working application in production",
        "The source code, owned by you",
        "Documentation and automated tests",
        "Trained users and a team that can maintain it",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "Should we build or buy?",
          answer:
            "If a product fits at a reasonable cost, buy it. We say so when we see it. We build when your process is the advantage.",
        },
        {
          question: "Who owns the code?",
          answer: "You do. We hand over source code, documentation and access.",
          confirm: "sponsor approves default IP terms",
        },
        {
          question: "How do you handle changes mid-project?",
          answer:
            "Working releases come early, so you spot what is wrong while changes are small, and we agree changes in writing.",
        },
        {
          question: "Can you take over software someone else built?",
          answer:
            "Often, yes. We start by reading the code and tell you what we find before agreeing to anything.",
        },
      ],
    },
    cta: { title: "Tell us the process that needs better software", action: bookACall },
  },
  {
    slug: "talent-staffing",
    order: 6,
    title: "Talent & Staffing",
    summary: "Engineers on your team without a long hiring cycle.",
    searchIntent: [
      "IT staffing company Michigan",
      "contract software engineers",
      "technology staffing and direct hire",
    ],
    meta: {
      title: "IT Staffing and Technology Talent | Horizon Softech",
      description:
        "Contract, contract-to-hire and direct placement of technology professionals, screened by people who have done the work.",
      path: "/services/talent-staffing",
    },
    h1: "Engineers on your team, screened by people who have done the job",
    intro:
      "Horizon began in technology staffing, and it is still how many clients first meet us. If you need engineers on your team without running a long hiring cycle, we find them, check them and put them in place. The same screening now covers the AI, data and cloud roles that are hardest to fill.",
    capabilities: {
      heading: "What we offer",
      items: [
        {
          title: "Contract",
          body: "Engineers on your team for a set period, to add capacity or specific skills.",
        },
        {
          title: "Contract-to-hire",
          body: "Try a person on real work before you offer a permanent role.",
        },
        {
          title: "Direct placement",
          body: "We run the search for a permanent technology role, from profile to accepted offer.",
        },
        {
          title: "Team augmentation",
          body: "A small group of our engineers with a lead, when you need capacity and a point of accountability.",
          confirm: "Horizon fields managed teams",
        },
        {
          title: "AI, data and cloud roles",
          body: "Practical technical checks for these roles, beyond matching keywords on a resume.",
        },
      ],
    },
    engagement: {
      confirm: engagementConfirm,
      heading: "How an engagement runs",
      steps: [
        {
          title: "Understand the role",
          body: "We talk to the hiring manager about the environment, the work and what good looks like.",
        },
        {
          title: "Screen",
          body: "Recruiters check communication, work history, credentials and references, and test technical skills by interview or test.",
          confirm: "this is the current process; it is taken from the 2014 site",
        },
        {
          title: "Support",
          body: "We check in during onboarding and afterwards, so problems surface early.",
        },
      ],
    },
    outcomes: {
      heading: "What you end up with",
      items: [
        "A short list of screened candidates, with a written summary of each",
        "Interviews with people who fit the role, not a stack of resumes",
        "A person in the seat and a point of contact for both sides",
        "A route from contract to permanent when it fits",
      ],
    },
    faq: {
      heading: "Questions we get",
      items: [
        {
          question: "How do you screen candidates?",
          answer:
            "Recruiters verify work history and credentials, check references and test technical skills. You see a written summary of each candidate.",
          confirm: "screening process",
        },
        {
          question: "Can you fill AI and data roles?",
          answer: [
            "We will tell you plainly what the market looks like for the role and how long it is likely to take.",
            { value: null, confirm: "Horizon's recent record in these roles" },
          ],
        },
        {
          question: "What are the engagement types?",
          answer: "Contract, contract-to-hire and direct placement.",
          confirm: "all three are currently offered",
        },
        {
          question: "Do you also handle projects, or only people?",
          answer:
            "Both. Many clients start with a placement and later ask us to take on a project. The other five services on this site cover that.",
        },
      ],
    },
    cta: { title: "Need engineers on your team?", action: bookACall },
    // Label reused from docs/copy/about.md; hs-cmo may supply a candidate-specific one.
    candidateLink: { label: "Careers at Horizon", href: "/careers" },
  },
];

export const servicesIndex = {
  meta: {
    title: "Services | Horizon Softech",
    description:
      "Six services from one team: AI strategy, AI applications, data engineering, cloud modernization, custom software and technology staffing.",
    path: "/services",
  } satisfies PageMeta,
  eyebrow: "Services",
  /** Visual arrow label on service cards and rows (design-system section 8, ServiceCard). */
  cardLinkLabel: "Explore",
  h1: "Six services, one accountable team",
  intro:
    "Start with the problem you have. Each service below says what we do about it, how an engagement runs and what you end up with.",
  byProblem: {
    id: "by-problem",
    heading: "Find your starting point",
  },
  notSure: {
    id: "not-sure",
    heading: "Not sure which one you need?",
    body: "Most clients start with a conversation, not a service. Tell us the problem and we will say which part of this list fits, including when the answer is that you do not need us." satisfies RichText,
    cta: bookACall,
  },
} as const;

/** Shared labels on every service detail page (docs/design/pages.md section 6). */
export const serviceDetail = {
  related: {
    id: "related",
    heading: "Related services",
  },
} as const;

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** Eyebrow on a service detail page, e.g. "Service 03 / 06". */
export function serviceEyebrow(service: Service): string {
  return `Service ${String(service.order).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
}

/** HorizonField marker for a service detail page: order / 7, as a percent. */
export function serviceMarker(service: Service): number {
  return Math.round((service.order / (services.length + 1)) * 10000) / 100;
}
