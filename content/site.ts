/**
 * Site content - derived from Ajmal's Executive Brand Bible + resume facts.
 * Voice rules (Ch. 10): calm, concrete, no buzzwords. Never invent achievements.
 */

export const site = {
  name: "Ajmal Sirajudeen",
  fullName: "Ajmal Zaheen Sirajudeen",
  title: "Ajmal Sirajudeen - Enterprise Platforms & Technical Product Strategy",
  description:
    "I help connect the dots: enterprise platforms, technical product strategy, and cross-team alignment.",
  location: "New York, New York",
  nav: [
    { id: "about", label: "About me", href: "#about" },
    { id: "profile", label: "Profile", href: "#profile" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "work", label: "Case studies", href: "#work" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] as const,
  contact: {
    email: "ajmalsirajudeen93@gmail.com",
    linkedin: "https://www.linkedin.com/in/ajmalz/",
    github: "https://github.com/AjmalSirajudeen",
    /** Phone kept off the public site by default */
    phone: null as string | null,
    resumeHref: "/Ajmal_Sirajudeen_Solutions_Architect_Resume.pdf",
    resumeLabel: "Download resume",
  },
  hero: {
    brand: "Ajmal Sirajudeen",
    roleLabel: [
      "Product Management",
      "Strategy & Operations",
      "Financial Engineering",
      "Customer Success",
    ] as const,
    tagline: "I help connect the dots",
    aside: {
      label: "Currently",
      bodyAfterBrand:
        ", I work across product, engineering, data, and customers to turn complex financial workflows into scalable technology.",
      note: "New York · Enterprise platforms & integrations",
    },
    ctas: [
      { label: "My journey so far", href: "#experience", variant: "primary" },
      { label: "Case studies", href: "#work", variant: "secondary" },
      {
        label: "Download resume",
        href: "/Ajmal_Sirajudeen_Solutions_Architect_Resume.pdf",
        variant: "secondary",
        download: true,
      },
    ] as const,
  },
  about: {
    eyebrow: "About",
    headline: "Find a need. Assess the need. Fill the need. Sell the need",
    body: "As a systems engineer, I look at the whole picture: people, process, data, and software. I work across customers, product, engineering and sales to find where the system breaks, shape a practical fix, and explain the why to everyone involved.",
    thinkingLabel: "How I think",
    principles: [
      {
        title: "Understand before solving",
        body: "Workflow, constraints, and the real bottleneck first. A clever answer to the wrong problem still fails.",
      },
      {
        title: "Translate, don’t relay",
        body: "Customers speak in outcomes. Engineering speaks in capabilities. Sales speaks in value. I translate between them.",
      },
      {
        title: "Prove it early",
        body: "Examples, POCs, prototypes, and evidence reduce ambiguity before teams commit to a larger build.",
      },
      {
        title: "Improve before rebuilding",
        body: "Understand what already exists before creating something new. New work has to earn its place.",
      },
    ] as const,
  },
  profile: {
    eyebrow: "Profile",
    headline: "I work where technology, market needs, and people meet",
    stats: [
      { value: "25+", label: "Enterprise customers supported" },
      { value: "7+", label: "Products / platforms influenced" },
      { value: "12+", label: "Years across B2B enterprise technology" },
    ] as const,
    technicalLabel: "Technical",
    technical: [
      {
        title: "Enterprise platforms",
        body: "How complex systems get adopted, connected, and improved across teams.",
        icon: "platform",
      },
      {
        title: "APIs & SDKs",
        body: "Integration patterns, technical requirements, documentation, and working examples.",
        icon: "api",
      },
      {
        title: "Architecture conversations",
        body: "Feasibility, dependencies, trade-offs, and system design tied to the customer problem.",
        icon: "architecture",
      },
      {
        title: "Data & diagnostics",
        body: "Logs, datasets, usage patterns, and evidence before recommendations.",
        icon: "data",
      },
      {
        title: "AI-enabled workflows",
        body: "AI to accelerate research, prototyping, and analysis, without removing human judgment.",
        icon: "build",
      },
    ] as const,
    peopleLabel: "Working with people",
    people: [
      {
        title: "Influence before hierarchy",
        body: "Preparation and clarity beat title. The best idea should win.",
        icon: "influence",
      },
      {
        title: "Presentation & documentation",
        body: "Decks and notes people can reuse, so the decision doesn’t die in the room.",
        icon: "docs",
      },
      {
        title: "Stakeholder alignment",
        body: "Get trade-offs on the table early. Leave with one plan, not three versions.",
        icon: "align",
      },
      {
        title: "Enable go-to-market",
        body: "Help sales and account teams explain the platform without waiting on me.",
        icon: "coach",
      },
    ] as const,
    toolkitGroups: [
      {
        label: "Data & diagnostics",
        icon: "code",
        items: ["SQL", "Python", "C#", "C++"],
      },
      {
        label: "Technologies",
        icon: "api",
        items: ["REST APIs", "SDKs", "OpenAPI / Swagger", "Postman", "AWS", "Azure"],
      },
      {
        label: "Customer & GTM",
        icon: "product",
        items: ["Salesforce", "Gainsight", "Jira", "Confluence"],
      },
      {
        label: "Build & collaboration",
        icon: "build",
        items: ["Git", "GitHub", "Jenkins", "Miro", "Figma", "Copilot", "Claude"],
      },
    ] as const,
  },
  experience: {
    eyebrow: "Experience",
    headline: "From project management to product & strategy",
    roles: [
      {
        id: "moodys",
        org: "Moody's Analytics",
        logo: "/logos/moodys.png",
        title: "Associate Director, Financial Engineering",
        location: "New York, NY",
        start: "Apr 2019",
        end: "Present",
        summary:
          "Grew into a technical product lead for enterprise platforms and integrations: customer discovery, solution design, product collaboration, and internal platform enablement.",
        highlights: [
          "Product strategy for enterprise APIs, data services, and partner integrations",
          "Customer discovery and technical translation across Product and Engineering",
          "Self-serve tools and SDK-oriented enablement to reduce implementation friction",
        ],
      },
      {
        id: "arkieva",
        org: "Arkieva",
        logo: "/logos/arkieva.png",
        title: "Product Implementation Consultant",
        location: "Wilmington, DE",
        start: "Nov 2016",
        end: "Mar 2019",
        summary:
          "Entered enterprise software by aligning platforms with real operational workflows, learning that successful implementation depends more on understanding customer processes than on configuration alone.",
        highlights: [
          "Decision-support solutions for enterprise planning and operations",
          "Customer data models and workflow alignment across complex orgs",
          "Process improvement recommendations grounded in operational data",
        ],
        writingHref: "https://arkieva.com/authors/ajmal-sirajudeen/",
        writingLabel: "Read the essays",
      },
      {
        id: "pacific",
        org: "Pacific Controls Cloud Services",
        logo: "/logos/pacific-controls.svg",
        title: "Project Engineer",
        location: "Dubai, U.A.E.",
        start: "Sep 2014",
        end: "Jun 2015",
        summary:
          "Early experience collecting, cleaning, and analyzing operational data, and coordinating software studies to improve how cloud services were used.",
        highlights: [
          "Electrical and HVAC data QA for operational recommendations",
          "Market and utilization research for Cloud SaaS services",
        ],
      },
      {
        id: "cornell",
        org: "Cornell University",
        logo: "/logos/cornell.png",
        title: "Master's, Industrial & Systems Engineering",
        location: "Ithaca, NY",
        start: "Graduate study",
        end: "",
        summary:
          "The lasting lesson was systems thinking: analyzing organizations as interconnected systems of technology, data, operations, and human decision-making.",
        highlights: [
          "Systems thinking across technology, operations, and people",
          "INCOSE Student Chapter President (2016)",
          "Six Sigma Black Belt (Cornell)",
        ],
      },
      {
        id: "anna",
        org: "Anna University",
        logo: "/logos/anna.png",
        title: "Bachelor's, Electrical & Electronics Engineering",
        location: "Chennai, India",
        start: "Undergraduate",
        end: "",
        summary:
          "Analytical foundations in engineering, and an early pull toward programming and how systems behave, not only how they are used.",
        highlights: [],
      },
    ] as const,
  },
  caseStudies: {
    eyebrow: "Selected work",
    headline: "Featured engagements",
    intro:
      "Three engagements, three kinds of work: orchestrating products around a client workflow, re-architecting a system to scale, and drawing the authorization boundary that keeps partner integrations under control.",
    items: [
      {
        id: "structured-credit-platform",
        kicker: "Moody's Analytics",
        logo: "/logos/moodys.png",
        logoAlt: "Moody's",
        tags: [
          { label: "Customer discovery", icon: "search" },
          { label: "Cross-product platforms", icon: "platform" },
          { label: "APIs & data", icon: "api" },
          { label: "Cross-functional strategy", icon: "users" },
        ] as const,
        title: "Building a next-generation structured credit intelligence platform",
        role: "Enterprise solution design · Technical strategy · Product collaboration · Customer discovery · Platform integration",
        hook: "The client wanted Moody’s data to help answer investment questions. That data was fragmented across products. I helped figure out how to use and orchestrate them for their use case.",
        summary:
          "A structured-credit technology company needed a modern analytics platform capable of transforming fragmented market data into actionable intelligence for investment professionals. Rather than implementing a single product, the engagement required bringing together multiple enterprise products, including APIs, data feeds, analytics engines, and research capabilities into a unified platform that could support complex investment workflows at scale. My role was to bridge customer requirements, product capabilities, and engineering execution to help design and operationalize the solution.",
        questions: [
          "Which new structured-finance deals entered the market?",
          "How are securities connected across multiple datasets?",
          "What did a transaction look like at original issuance?",
          "How should securities be evaluated relative to benchmark curves?",
          "How can market intelligence be generated from multiple systems?",
        ],
        challenge:
          "The data existed, but it was fragmented across products, identifiers, and workflows. The challenge wasn't simply integrating APIs; it was designing a cohesive enterprise solution around the client's actual investment workflow.",
        approachSteps: [
          {
            title: "Enterprise discovery",
            body: "Worked directly with customer stakeholders to understand investment workflows, identify business objectives, and translate operational problems into technical requirements.",
          },
          {
            title: "Requirements translation",
            body: "Translated customer outcomes into concrete product and technical requirements, identifying what existing platform capabilities could support and where gaps remained.",
          },
          {
            title: "Solution design",
            body: "Mapped requirements across multiple Moody’s product families and helped determine how APIs, data feeds, research, and analytics could work together.",
          },
          {
            title: "Technical validation",
            body: "Used SDK examples, prototypes, data analysis, logs, and technical investigation to validate assumptions and help teams reproduce and understand problems.",
          },
          {
            title: "Product collaboration",
            body: "Partnered with Product and Engineering on feasibility, priorities, and enhancements around issuance analytics, pricing, benchmarks, identifiers, and workflow automation.",
          },
          {
            title: "Cross-functional orchestration",
            body: "Connected customers with Product, Engineering, Data, QA, Customer Success, Sales, and other teams to move from discovery to implementation. Designed and influenced the solution across teams; did not build the platform alone.",
          },
        ] as const,
        evolution:
          "Useful capabilities already existed. The work was orchestration, integration, standardization, and workflow design, so products worked together around the client's investment questions.",
        architectureBefore: {
          label: "Before",
          badge: "Fragmented",
          caption:
            "The client had useful capabilities but had to connect the pieces by hand.",
          source: "Fragmented market data & identifiers",
          layout: "silos" as const,
          nodes: ["APIs", "Data feeds", "Research", "Analytics"],
          nodeCaption: "Separate silo",
          friction: "Manual reconciliation across products",
          outcome: "Partial answers · Slower workflows",
        },
        architectureAfter: {
          label: "After",
          badge: "Orchestrated",
          caption:
            "Capabilities were orchestrated around the client's investment questions, not left as a pile of integrations.",
          steps: [
            {
              label: "Market data",
              detail: "Multi-source inputs, mapped into a coherent model",
            },
            {
              label: "Moody's platform capabilities",
              detail: "APIs · Data feeds · Research · Analytics",
            },
            {
              label: "Client intelligence platform",
              detail: "Deal discovery · Security master · Pricing · Liquidity · Market intelligence",
            },
            {
              label: "Investment teams",
              detail: "From market discovery to analysis in one workflow",
            },
          ],
        },
        productAreasHeading: "Key product areas",
        productAreas: [
          {
            title: "Security master & data standardization",
            body: "Identifier mapping, metadata consistency, and security master construction across multiple enterprise systems.",
            icon: "layers",
          },
          {
            title: "Historical analytics",
            body: "Capabilities supporting reconstruction of transactions based on original issuance characteristics.",
            icon: "clock",
          },
          {
            title: "Pricing & benchmark intelligence",
            body: "Benchmark-relative pricing, spread analysis, valuation workflows, and historical benchmark comparisons.",
            icon: "chart",
          },
          {
            title: "Platform scalability",
            body: "Improving data acquisition, processing efficiency, and operational scalability as enterprise adoption increased.",
            icon: "scale",
          },
        ],
        outcomesBefore: [
          "Fragmented datasets",
          "Manual reconciliation",
          "Separate product workflows",
          "Limited historical context",
          "Disconnected analytics",
        ] as const,
        outcomesAfter: [
          "Unified security master",
          "Standardized data workflows",
          "Historical issuance-state analytics",
          "Integrated pricing and benchmark intelligence",
          "More automated reconciliation",
          "Scalable structured-credit analytics workflow",
        ] as const,
        outcomesClosing:
          "The result was a workflow where investment teams could move from market discovery to analysis without manually stitching together multiple independent data sources.",
        lessons: [
          "Handing someone five good products can still leave them stuck if nobody helps connect those products to their day-to-day questions.",
          "Sitting with how the client actually worked mattered more than any architecture slide. Once that was clear, the right combination of Moody’s capabilities was much easier to see.",
          "The work wasn’t about feature shipping. It was about making a complicated platform feel simple enough for real people to use.",
        ],
      },
      {
        id: "credit-risk-modeling-scale",
        kicker: "Moody's Analytics",
        logo: "/logos/moodys.png",
        logoAlt: "Moody's",
        tags: [
          { label: "Technical strategy", icon: "search" },
          { label: "Cloud architecture", icon: "cloud" },
          { label: "Platform scalability", icon: "scale" },
          { label: "Performance engineering", icon: "bolt" },
        ] as const,
        title: "Scaling Credit Risk Modeling",
        role: "Technical strategy · Systems analysis · Cloud architecture · Product collaboration · Engineering partnership",
        hook: "Custom credit-model runs were taking more than two hours, and the failures weren’t in the model alone. The workflow around it had become the bottleneck.",
        summary:
          "A credit modeling capability supporting the corporate asset universe had become hard to scale. Custom runs needed large amounts of data aggregated and processed on demand, while the existing workflow moved data sequentially across database servers. As request volume grew, custom runs could take more than two hours, migrations failed too often, and shared reporting infrastructure became a bottleneck. My role was to investigate the end-to-end workflow, identify architectural and processing bottlenecks, and work with Engineering to redesign the process for faster, more reliable, and more scalable execution.",
        questions: [
          "Custom runs taking more than two hours",
          "Sequential data movement between coast-separated database servers",
          "Bulk-copy dependencies introducing failure points",
          "Reporting server strained under concurrent custom requests",
          "Partner products hesitant to expand access because of reliability concerns",
        ],
        challenge:
          "The workflow had to support scheduled predefined configurations and on-demand custom runs with user-provided inputs. This wasn’t simply a slow model. The bottleneck was distributed across data movement, processing workflow, database dependencies, and reporting architecture.",
        approachSteps: [
          {
            title: "Systems analysis",
            body: "Studied the end-to-end workflow to find processing bottlenecks, failure points, unnecessary dependencies, and better ways for data to move through the system.",
          },
          {
            title: "Solution design",
            body: "Helped split the work into two phases: first migration reliability and custom-run processing, then reporting infrastructure that could handle higher request volume.",
          },
          {
            title: "Cloud / workflow architecture",
            body: "Worked with Engineering on a redesigned flow using Amazon S3 for storage and AWS Glue and Lambda for data movement, processing triggers, and notifications. Did not implement the cloud stack alone.",
          },
          {
            title: "Platform scalability",
            body: "Identified ways to move more request handling into the application layer, reduce database load, remove redundant calls, and push toward a more microservice-oriented design.",
          },
          {
            title: "Technical validation",
            body: "Supported engineering testing, data QA, and user acceptance testing with end users to validate the redesigned workflow.",
          },
          {
            title: "Cross-functional collaboration",
            body: "Worked across Product, Engineering, technical teams, and end users to connect the technical redesign with customer requirements and broader product adoption.",
          },
        ] as const,
        evolution:
          "The redesign moved the workflow from sequential, database-coupled processing toward a more decoupled, cloud-based path that could scale with request volume.",
        architectureBefore: {
          label: "Before",
          badge: "Sequential",
          caption:
            "Custom runs traveled a tightly coupled path: reporting and databases carried too much of the load, and data moved one step at a time.",
          source: "Custom run request",
          layout: "chain" as const,
          nodes: [
            "Application / reporting layer",
            "Reporting + database servers",
            "Sequential coast-to-coast migration",
            "Credit modeling",
          ],
          nodeCaption: "Coupled step",
          friction: "Bulk-copy · Coast-to-coast movement · Migration failures",
          outcome: "2+ hour custom runs · Strained reporting · Missed requests",
        },
        architectureAfter: {
          label: "After",
          badge: "Decoupled",
          caption:
            "Requests could be accepted in the application layer without putting the same processing burden on reporting and database infrastructure.",
          steps: [
            {
              label: "Custom run request",
              detail: "Accepted through the application / API layer",
            },
            {
              label: "Job trigger",
              detail: "Kicks off processing without blocking the reporting path",
            },
            {
              label: "Amazon S3 + Glue / Lambda",
              detail: "Storage, data movement, processing triggers, and notifications",
            },
            {
              label: "Credit modeling + results",
              detail: "Faster runs with clearer handoff back to users",
            },
          ],
        },
        productAreasHeading: "Key technical changes",
        productAreas: [
          {
            title: "Data migration",
            body: "Removed bulk-copy processes, reduced unnecessary server dependencies, moved storage and movement toward S3, and enabled concurrent migration.",
            icon: "layers",
          },
          {
            title: "Custom processing",
            body: "Redesigned the custom-run workflow around S3, AWS Glue, and Lambda for more efficient data movement, job triggering, and notifications.",
            icon: "bolt",
          },
          {
            title: "Reporting infrastructure",
            body: "Moved toward a more microservice-oriented design so the application layer could handle more API request processing with less database load.",
            icon: "platform",
          },
          {
            title: "Workflow efficiency",
            body: "Removed redundant calls from the custom-run path and cut unnecessary processing steps.",
            icon: "flow",
          },
        ],
        outcomesBefore: [
          "Custom runs taking 2+ hours",
          "Frequent migration failures",
          "Reporting server under strain",
          "Some requests left unprocessed",
          "Partners hesitant to expand access",
        ] as const,
        outcomesAfter: [
          "Custom runs under 1 hour",
          "Fewer processing errors",
          "More reliable migrations",
          "Reporting path able to absorb higher request volume",
          "Partners able to extend the capability to more clients",
        ] as const,
        outcomesClosing:
          "Better performance and reliability addressed a real customer concern around adoption and contract renewal, not just an internal ops metric.",
        lessons: [
          "Performance problems are often architecture problems wearing a different name.",
          "Making one step faster is the wrong fix when the system is forcing everything to move in sequence.",
          "The useful work was changing how the workflow was divided, where dependencies lived, and what the application layer had to own.",
        ],
      },
      {
        id: "deal-access-authorization",
        kicker: "Moody's Analytics",
        logo: "/logos/moodys.png",
        logoAlt: "Moody's",
        tags: [
          { label: "Technical strategy", icon: "search" },
          { label: "Partner integrations", icon: "api" },
          { label: "Access control", icon: "shield" },
          { label: "Identity mapping", icon: "users" },
        ] as const,
        title: "Controlling Deal Access Across Partner Integrations",
        role: "Technical strategy · Partner integrations · Access control · Identity mapping · Platform collaboration",
        hook: "A partner integration could request deal-level data without checking whether the client was entitled to that instrument. The fix wasn’t more auth complexity for the partner. It was a clear yes-or-no boundary.",
        summary:
          "A partner integration allowed clients to access deal-level data without verifying authorization for each financial instrument. That left a governance gap: clients could potentially reach beyond their subscription entitlements, including issuer-restricted information. The work was to introduce deal-level access control without forcing the partner to understand or expose underlying entitlement logic. I worked across stakeholders, Platform Services, and the partner development team to define requirements, resolve the identity-mapping problem, and help deliver and validate an authorization workflow the integration could consume.",
        questions: [
          "No deal-level check before cashflow or deal access",
          "Issuer-restricted data reachable without an entitlement gate",
          "Partner should not own internal entitlement logic",
          "SSO identity not linked to deal-library credentials",
          "Need a simple yes-or-no access decision for each request",
        ],
        challenge:
          "The partner integration had no deal-level access controls. A client could request cashflows for an instrument without the integration first determining entitlement, which mattered most for issuer-restricted data. The goal was an intermediate authorization layer that answered one question: should this client be allowed to access this deal? The hard part was connecting the client’s existing SSO identity to the authorization information used by the internal deal library.",
        approachSteps: [
          {
            title: "Requirements & use cases",
            body: "Defined requirements and access-control use cases with stakeholders, focusing on how client identity, security identifier, subscription entitlement, and deal access related.",
          },
          {
            title: "Integration analysis",
            body: "Mapped the engineering dependencies between the partner integration, SSO, Platform Services, and the internal deal library.",
          },
          {
            title: "Identity mapping",
            body: "The main technical challenge was linking the partner’s SSO identity to deal-library credentials. Identified the Salesforce ID (SFDC ID) as the common identifier that could bridge the systems.",
          },
          {
            title: "Authorization service design",
            body: "Worked with Platform Services to help define an externally facing service that accepts the partner’s SSO JWT and SFDC ID, then passes the request to an internal authorization service. Internal entitlement logic stayed abstracted from the partner.",
          },
          {
            title: "MVP & validation",
            body: "Collaborated with the partner development team on the MVP. Supported testing through Development, QA, and UAT, catching issues and iterating as needed. Did not build the service alone.",
          },
          {
            title: "Client rollout",
            body: "Developed messaging and documentation for partner clients to support rollout of the new access-control capability.",
          },
        ] as const,
        evolution:
          "The useful design was the boundary: the partner asks for an access decision; internal authorization stays behind the service.",
        architectureBefore: {
          label: "Before",
          badge: "Uncontrolled",
          caption:
            "A client request could reach deal or cashflow processing without the partner integration first checking entitlement.",
          source: "Client",
          layout: "chain" as const,
          nodes: [
            "Partner integration",
            "Deal / cashflow request",
            "Deal data",
          ],
          nodeCaption: "No access check",
          friction: "No deal-level authorization",
          outcome: "Possible access beyond entitlement · Restricted-data exposure",
        },
        architectureAfter: {
          label: "After",
          badge: "Authorization layer",
          caption:
            "The partner receives an access decision without needing to understand internal entitlement or deal-library logic.",
          steps: [
            {
              label: "Partner integration",
              detail: "Client request enters the existing partner experience",
            },
            {
              label: "External authorization service",
              detail: "Accepts SSO JWT, SFDC ID, and security identifier",
            },
            {
              label: "Internal authorization service",
              detail: "Determines entitlement without exposing internals to the partner",
            },
            {
              label: "Access decision → deal data",
              detail: "Cashflow or deal access only after a clear yes-or-no result",
            },
          ],
        },
        productAreasHeading: "Key technical changes",
        productAreas: [
          {
            title: "Identity mapping",
            body: "Used the SFDC ID as the common identifier between the partner’s SSO identity and internal authorization information.",
            icon: "search",
          },
          {
            title: "External service boundary",
            body: "Helped introduce an external-facing boundary the partner could call without direct access to internal authorization logic.",
            icon: "api",
          },
          {
            title: "Deal-level authorization",
            body: "Introduced a deal-level check based on client identity and the requested security identifier.",
            icon: "shield",
          },
          {
            title: "Partner integration & rollout",
            body: "Worked with the partner development team to wire the workflow into the existing experience and support client-facing rollout.",
            icon: "users",
          },
        ],
        outcomesBefore: [
          "No deal-level gate before cashflow access",
          "Partner exposed to entitlement complexity",
          "Issuer-restricted instruments without a clear control point",
          "Weak link between identity, entitlement, and deal access",
        ] as const,
        outcomesAfter: [
          "Authorization check before deal-level cashflow access",
          "Internal entitlement logic abstracted from the partner",
          "Clearer control point for issuer-restricted data",
          "Standardized yes-or-no authorization path for the integration",
        ] as const,
        outcomesClosing:
          "The work reduced the potential for unauthorized use of restricted data and the commercial and data-governance exposure that came with it. It did not claim to eliminate every risk; it put a real control where none existed.",
        lessons: [
          "Partners rarely need the full entitlement model. They need one reliable answer: does this client have access to this deal?",
          "The useful design work was the boundary, not the deepest detail of the authorization logic.",
          "Finding the identity bridge (SFDC ID) unlocked the rest of the workflow.",
        ],
      },
    ] as const,
    builds: {
      label: "On the side",
      body: "I like numbers, closing gaps, and things that are useful and a little beautiful.",
      ctaLabel: "GitHub",
      items: [
        {
          title: "crwlr",
          href: "https://github.com/AjmalSirajudeen/crwlr",
        },
        {
          title: "Airport delay analytics",
          href: "https://github.com/AjmalSirajudeen/atlanta-airport-delay-analytics",
        },
        {
          title: "NCAA Markov ranking",
          href: "https://github.com/AjmalSirajudeen/ncaa-markov-ranking",
        },
      ] as const,
    },
    writing: {
      label: "Writing",
      body: "Supply chain essays from my time at Arkieva.",
      ctaLabel: "Read the essays",
      href: "https://arkieva.com/authors/ajmal-sirajudeen/",
    },
  },
  ai: {
    eyebrow: "AI",
    headline: "AI should make experts faster, not replace their judgment",
    body: "I use AI to remove friction: research, prototyping, writing, and exploring options quickly. The call still sits with the human who owns the customer, the constraint, and the consequence.",
    principles: [
      {
        title: "Amplifier, not replacement",
        body: "Domain expertise sets direction. AI speeds the work. People stay accountable.",
        icon: "bolt",
      },
      {
        title: "Remove friction",
        body: "Summarize, draft, prototype, surface patterns so teams spend time deciding, not digging.",
        icon: "clean",
      },
      {
        title: "Trust over novelty",
        body: "If it doesn’t fit the workflow or earn confidence, it doesn’t belong in an enterprise product.",
        icon: "shield",
      },
    ] as const,
    workflow: {
      title: "Where AI shows up in my work",
      items: [
        "Research and structuring messy problem spaces",
        "Prototyping ideas before committing engineering time",
        "Drafting specs, docs, and customer-facing clarity",
        "Exploring technical options with engineering partners",
      ],
    },
    loop: [
      { label: "Expertise", detail: "Sets the question" },
      { label: "AI", detail: "Accelerates the work" },
      { label: "Judgment", detail: "Owns the decision" },
      { label: "Customer", detail: "Validates the outcome" },
    ],
    note: "A dedicated AI product case study can land here when you’re ready to publish one.",
  },
  contactSection: {
    eyebrow: "Contact",
    headline: "Let’s talk about the hard problems",
    body: "I'm interested in building products where the problem is complicated, the systems are interconnected, and someone needs to make sense of the whole thing.",
    ctaEmail: "Email me",
    ctaLinkedIn: "LinkedIn",
    ctaGitHub: "GitHub",
  },
} as const;
