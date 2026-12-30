/**
 * The projects on `/portfolio`, in display order. Descriptions, roles,
 * technologies and links are the owner's approved wording. List a technology only
 * once the owner has confirmed they worked with it.
 *
 * Keep this module free of `@/` imports: the tests load it directly with Node.
 */

type ProjectImage = {
  /** A file under `public/`. */
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  /** The short label opposite the name on the tile. */
  category: string;
  description: string;
  role: string;
  technologies: readonly string[];
  status?: string;
  /**
   * Set once the project has a case study in `data/case-studies/`. Its tile then
   * opens that page, and `link` appears there instead of on this one.
   */
  caseStudy?: true;
  link: { href: string; label: string };
  /** A wide tile fills the row; two half tiles share one. */
  layout: "wide" | "half";
  /**
   * `null` shows a placeholder. For a real image, supply about 2800×1630 (wide)
   * or 1840×1630 (half) with the subject centred: the crop varies by screen.
   */
  image: ProjectImage | null;
};

export const portfolioIntro = "Selected work across product design, full-stack and mobile development.";

export const projects: readonly Project[] = [
  {
    slug: "tipitaka-nepal",
    name: "Tipitaka Nepal",
    category: "Digital library",
    description:
      "A digital library for reading Buddhist texts. I contributed to its design and development, including information architecture, navigation and the reading experience.",
    role: "Product design · Full-stack development",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Live · In progress",
    link: { href: "https://tipitaka.dhamma.digital/", label: "Visit website" },
    layout: "wide",
    image: null,
  },
  {
    slug: "dhamma-digital",
    name: "Dhamma Digital",
    category: "Mobile app",
    description:
      "One app for Buddhist texts, chants, books and quizzes. I designed the UI/UX, led the consolidation of separate apps and worked on Android development.",
    role: "Product Design · Android Development",
    technologies: ["React Native", "Expo"],
    caseStudy: true,
    link: {
      href: "https://play.google.com/store/apps/details?id=com.vayudev.dhammadigital",
      label: "View on Google Play",
    },
    layout: "half",
    image: null,
  },
  {
    slug: "rawlink",
    name: "Rawlink",
    category: "Marketplace app",
    description:
      "A mobile marketplace connecting farmers directly with buyers. I contributed to its product design, development and Google Play release.",
    role: "Product design · App development",
    technologies: ["React Native"],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.nextevolvion.rawlink",
      label: "View on Google Play",
    },
    layout: "half",
    image: null,
  },
  {
    slug: "trayage",
    name: "Trayage",
    category: "Travel app",
    description: "A travel app. My work covered UI/UX design and development.",
    role: "UI/UX design · Development",
    technologies: ["Flutter"],
    link: {
      href: "https://www.behance.net/gallery/201515179/Travel-App-UIUX",
      label: "View on Behance",
    },
    layout: "wide",
    image: null,
  },
];
