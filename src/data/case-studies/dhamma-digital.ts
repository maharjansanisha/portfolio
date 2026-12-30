/**
 * Sources: the owner's confirmed account of the project and their role, with the
 * app repository's merged pull requests as supporting evidence. The Behance case
 * study has not been read.
 *
 * Timeline: the app was its own project of about three months, with a team of four.
 * Its exact dates are not known, so give none. The owner's longer involvement with
 * the organisation is a separate thing: never present its dates as the app's.
 *
 * Publish only what the owner has confirmed. Keep out other contributors' work,
 * and anything private to the organisation.
 *
 * Not ready to publish. Permission to republish the app's screens has still to be
 * confirmed with Dhamma Digital. The two images here show interface only. Keep the
 * other placeholders, and add no screenshot of book covers, book pages, verses,
 * translations, names or the logo to the project, until that is confirmed.
 */
import type { CaseStudy } from "./types";

export const dhammaDigital: CaseStudy = {
  slug: "dhamma-digital",
  title: "Dhamma Digital",
  subtitle: "Mobile app",
  metaDescription:
    "Dhamma Digital case study: product design and Android development for one app that brings separate Buddhist content apps together.",
  hero: { id: "hero", brief: "Cover: the Home screen", fit: "screens", images: [] },
  overview: [
    "Dhamma Digital is an in-house mobile app from the organisation of the same name. It brings together Buddhist resources that had been spread across separate apps.",
    "It is designed for monks, nuns and lay devotees, many of them older or less familiar with technology.",
    "I designed the app’s UI/UX, worked on its development and led the consolidation.",
  ],
  facts: [
    { label: "Organisation", value: "Dhamma Digital" },
    { label: "Project type", value: "In-house product" },
    { label: "Role", value: "Product Designer · Android Developer" },
    { label: "Duration", value: "About 3 months" },
    { label: "Team size", value: "4 people" },
    { label: "Built with", value: "React Native, Expo" },
  ],
  links: [
    {
      href: "https://play.google.com/store/apps/details?id=com.vayudev.dhammadigital",
      label: "View on Google Play",
    },
    {
      href: "https://www.behance.net/gallery/253218219/Buddhist-Learning-App-UXUI-Case-Study",
      label: "View design case study on Behance",
    },
  ],
  leadGallery: [
    {
      layout: "wide",
      slot: {
        id: "home",
        brief: "Home and navigation",
        caption: "Home gives each collection a card. The bottom bar stays in view below.",
        fit: "screens",
        images: [
          {
            src: "/images/projects/dhamma-digital/home-closeup.png",
            alt: "Close-up of the app’s Home screen: cards for Library, Dhamma Quiz and Sangha Karya above a bottom bar that labels Home",
            width: 738,
            height: 656,
          },
        ],
      },
    },
    { layout: "wide", slot: { id: "reader", brief: "The reading experience", fit: "screens", images: [] } },
  ],
  story: [
    {
      heading: "Challenge",
      paragraphs: [
        "The Dhammapada, Paritrana, Mahaparitrana, Abhidhamma and Dhamma Quiz each had their own app. People had to know which app held what, then install and learn each one.",
      ],
    },
    {
      heading: "Objective",
      paragraphs: ["Bring these resources into one app that feels calm, reads comfortably and is easy to find your way around."],
    },
    {
      heading: "My contribution",
      groups: [
        {
          title: "Product design",
          items: [
            "Designed the app’s UI/UX and created the Figma designs.",
            "Established the visual direction.",
            "Designed the screen layouts, navigation and user flows.",
            "Made the decisions on typography, readability and touch targets.",
            "Designed empty states and other interface patterns.",
          ],
          note: "I used Claude to iterate on designs. The product direction, design decisions and Figma work were mine.",
        },
        {
          title: "Android development",
          items: [
            "Developed the Android app with React Native and Expo.",
            "Implemented and extended app features.",
            "Worked on content architecture and app-side CMS and API integration.",
            "Improved the reader, library, search, offline and content experiences.",
            "Addressed Android-specific PDF memory and crash issues.",
          ],
        },
        {
          title: "Leadership",
          items: ["Led the consolidation of the separate apps into one unified application."],
        },
      ],
      note: "This was not a solo build: others contributed too. The backend and content management system were other contributors’ work.",
    },
    {
      heading: "Design decisions",
      groups: [
        { title: "One starting point", items: ["Several apps were becoming one, so people needed to find what they already knew. Home gives each collection its own card, with an icon, name and short description, instead of hiding them in a menu."] },
        { title: "Navigation", items: ["I kept navigation shallow so people could always find their way back. Four destinations stay in the bottom bar: Home, Library, Bookmarks and Settings."] },
        {
          title: "Two languages",
          items: ["The language someone reads scripture in may not be the one they want for menus. The verse reader therefore has its own Nepali and English tabs, separate from the app’s language. On Home, both options stay visible so the choice is never hidden."],
        },
        {
          title: "Reading verses",
          items: ["The Pali is the source text, so it comes first and larger, with the translation below. Text size stays within reach while reading, and the chosen size carries across the text readers."],
        },
        {
          title: "Reading books",
          items: ["Returning readers mostly want to pick up where they left off. Book details place progress above the main button, which changes from “Read Now” to “Continue”. A page slider makes long books quicker to move through."],
        },
        {
          title: "Visual style",
          items: [
            "Scripture calls for a quiet setting. Warm, paper-like backgrounds and brown text keep attention on the words, with one tan accent for actions.",
          ],
        },
      ],
    },
    {
      heading: "Outcome",
      paragraphs: ["Dhamma Digital now brings scripture, chants, a quiz and a library together in one app, with an interface in Nepali and English."],
    },
  ],
  closingGallery: [
    { layout: "wide", slot: { id: "library", brief: "Library: book details", fit: "screens", images: [] } },
    {
      layout: "wide",
      slot: {
        id: "settings",
        brief: "Appearance and language",
        caption: "Settings keeps appearance and language together at the top.",
        fit: "screens",
        images: [
          {
            src: "/images/projects/dhamma-digital/settings.png",
            alt: "The app’s Settings screen with a dark mode switch, Nepali and English language options, and About and Legal links",
            width: 738,
            height: 1496,
          },
        ],
      },
    },
    {
      layout: "pair",
      slots: [
        { id: "typography", brief: "Adjustable text size", fit: "screens", images: [] },
        { id: "controls", brief: "Moving through a book", fit: "screens", images: [] },
      ],
    },
  ],
};
