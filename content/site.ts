/**
 * Site content — derived from Ajmal's Executive Brand Bible + resume facts.
 * Voice rules (Ch. 10): calm, concrete, no buzzwords. Never invent achievements.
 */

export const site = {
  name: "Ajmal Sirajudeen",
  fullName: "Ajmal Zaheen Sirajudeen",
  title: "Ajmal Sirajudeen — Enterprise Platform & Technical Product Strategy",
  description:
    "Enterprise Platform & Technical Product Strategist. Helps organizations understand complex systems, translate customer needs into technical direction, and improve enterprise platforms over time.",
  location: "New York, New York",
  contact: {
    email: "ajmalsirajudeen93@gmail.com",
    linkedin: "https://www.linkedin.com/in/ajmalz/",
    /** Phone kept off the public site by default */
    phone: null as string | null,
  },
  hero: {
    brand: "Ajmal Sirajudeen",
    roleLabel: "Enterprise Platform & Technical Product Strategy",
    headlineLead: "I help organizations understand complex systems",
    headlineAccent: "and make them work better for the people who rely on them.",
    subheadline:
      "Customer discovery, technical translation, and enterprise platform strategy—bridging customers, product, and engineering so platforms are easier to adopt, easier to evolve, and more valuable over time.",
    focus: [
      "Customer Discovery",
      "Enterprise Platforms",
      "APIs & Technical Strategy",
    ] as const,
    aside: {
      label: "Currently",
      body: "At Moody's Analytics, helping enterprise customers adopt and extend platforms—through APIs, discovery, and cross-functional product collaboration.",
      note: "New York · Enterprise platforms & integrations",
    },
    cta: {
      label: "See how I work",
      href: "#about",
    },
  },
  about: {
    eyebrow: "About",
    headline: "Find a need. Fill a need.",
    body: "As a systems engineer, I look at the whole picture: people, process, data, and software—not one ticket in isolation. I work across customers, product, and engineering to find where the system breaks, shape a practical fix, and explain it clearly to whoever needs to decide.",
    pillars: [
      {
        title: "Systems view",
        body: "I map how workflows, platforms, and teams connect, so we solve the real constraint instead of patching a symptom.",
      },
      {
        title: "Technical product work",
        body: "I get into APIs, integrations, edge cases, and trade-offs with engineering, and help shape solutions that can ship and scale.",
      },
      {
        title: "Customer clarity",
        body: "I stay close to how customers use the platform, translate friction into action, and keep delivery tied to outcomes they care about.",
      },
    ] as const,
  },
  experience: {
    eyebrow: "Experience",
    headline: "From enterprise implementation to platform product leadership.",
    intro:
      "I started in engineering, learned enterprise software by implementing it with customers, and now lead financial engineering and product work at Moody's Analytics.",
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
          "Grew into a technical product lead for enterprise platforms and integrations—customer discovery, solution design, product collaboration, and internal platform enablement.",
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
          "Entered enterprise software by aligning platforms with real operational workflows—learning that successful implementation depends more on understanding customer processes than on configuration alone.",
        highlights: [
          "Decision-support solutions for enterprise planning and operations",
          "Customer data models and workflow alignment across complex orgs",
          "Process improvement recommendations grounded in operational data",
        ],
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
          "Early experience collecting, cleaning, and analyzing operational data—and coordinating software studies to improve how cloud services were used.",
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
        logo: "/logos/anna.svg",
        title: "Bachelor's, Electrical & Electronics Engineering",
        location: "Chennai, India",
        start: "Undergraduate",
        end: "",
        summary:
          "Analytical foundations in engineering—and an early pull toward programming and how systems behave, not only how they are used.",
        highlights: [],
      },
    ] as const,
  },
} as const;
