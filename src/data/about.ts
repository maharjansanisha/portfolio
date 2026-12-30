/**
 * Professional content comes from the owner's CV (supplied November 2026).
 * The Framer reference supplies the layout only: its About copy, testimonials and
 * most of its jobs are template content.
 */

/** About the length of the reference's introduction, so the reveal paces alike. */
export const aboutIntro =
  "I’m Sanisha Maharjan – a product designer and mobile app developer based in Kathmandu. I turn product requirements into user flows, wireframes and polished interfaces, and translate Figma designs into mobile experiences with React Native and Flutter. Working across design and development teams, I focus on reusable components and on practical, polished work that balances usability with technical feasibility. I also teach product design to bachelor’s-level students in non-credit sessions.";

type Month = { dateTime: string; label: string };

type Role = {
  /** Dates, or a label for an entry the CV gives no dates for. */
  period: { start: Month; end: Month | "Present" } | string;
  title: string;
  organisation: string;
  /** Says when an entry is not formal employment. */
  note?: string;
  highlights: readonly string[];
};

export const experience: readonly Role[] = [
  {
    period: { start: { dateTime: "2022-06", label: "Jun 2022" }, end: "Present" },
    title: "Full-Stack Developer",
    organisation: "Dhamma Digital",
    note: "Volunteer / Freelance",
    highlights: [
      "Design and build features for a live Google Play app for reading books and magazines, with a React Native frontend, NestJS backend and Neon database.",
      "Contributed to consolidating previously separate apps into one unified app.",
      "Contributed to content architecture, CMS/API integration and application improvements for the live app.",
      "Contributed to the design and full-stack development of Tipitaka Nepal, a digital platform for reading Buddhist texts.",
    ],
  },
  {
    period: { start: { dateTime: "2026-01", label: "Jan 2026" }, end: "Present" },
    title: "Product Designer & React Native Developer",
    organisation: "Next Evolvion Pvt. Ltd.",
    highlights: [
      "Build designed interfaces in React Native and work with developers and stakeholders on feasibility and scope.",
      "Maintain reusable Figma design systems and component libraries so designs and production code stay consistent.",
      "Mentor a design intern in UX principles, Figma workflows and design systems.",
    ],
  },
  {
    period: {
      start: { dateTime: "2025-01", label: "Jan 2025" },
      end: { dateTime: "2025-08", label: "Aug 2025" },
    },
    title: "Lead UI/UX Designer",
    organisation: "Smart Solutions Technology Pvt. Ltd.",
    highlights: [
      "Led UI/UX design activities, translating product requirements into user flows, wireframes and polished interfaces.",
      "Collaborated with developers to communicate design decisions and ensure accurate implementation.",
      "Mentored junior designers, providing guidance and feedback on design work and helping improve their design skills.",
      "Participated in candidate interviews and supported the design team’s growth.",
    ],
  },
  {
    period: {
      start: { dateTime: "2023-01", label: "Jan 2023" },
      end: { dateTime: "2024-12", label: "Dec 2024" },
    },
    title: "Creative Developer",
    organisation: "HexEven Technology Pvt. Ltd.",
    highlights: [
      "Turned interface designs into production-ready Flutter mobile applications, working from design specifications alongside senior designers and developers.",
      "Kept implementations visually consistent with approved designs while meeting deadlines.",
    ],
  },
  {
    period: "Teaching",
    title: "Product Design Instructor",
    organisation: "Reliance International Academy",
    note: "Non-credit sessions",
    highlights: [
      "Teach Product Design to bachelor’s-level students in non-credit sessions.",
      "Share practical Product Design knowledge and help students understand design concepts.",
    ],
  },
];

/** The large moving line. Each is a discipline or skill listed in the CV. */
export const tickerItems = ["Product Design", "Mobile App Development", "Design Systems"] as const;
