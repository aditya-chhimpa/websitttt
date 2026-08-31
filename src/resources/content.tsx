import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

// ============================================================
// This file is the single place to edit your site's content.
// Everything below flows through automatically — the nav labels,
// page titles, the About page, the home page hero, etc.
// ============================================================

const person: Person = {
  firstName: "Adi",
  lastName: "",
  name: `Adi`,
  role: "Security Researcher & Bug Hunter",
  avatar: "/images/avatar.jpg", // placeholder generated for you — replace with a real photo
  email: "you@example.com", // replace with your real contact email
  location: "Asia/Kolkata", // IANA time zone identifier — adjust if this isn't right
  languages: ["English"], // optional: leave the array empty if you don't want to display languages
  locale: "en",
};

const newsletter: Newsletter = {
  display: false, // turned off — no mailing list for now
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My writing on security research and bug hunting</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/yourhandle", // replace with your real GitHub
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/yourhandle", // replace with your real LinkedIn
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Breaking things so they don&apos;t break in prod</>,
  featured: {
    display: false, // turn on once you have a real flagship project to highlight
    title: <></>,
    href: "/work",
  },
  subline: (
    <>
      I&apos;m {person.firstName}, a security researcher and bug hunter. I find the bugs
      before someone else does — here&apos;s what I&apos;ve been building and breaking.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // no booking link for now — set true and add your cal.com/similar link if you want one
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.firstName} is a security researcher and bug hunter with a passion for finding
        the flaws others miss — in web applications, APIs, and the systems behind them. When
        not hunting bugs professionally, {person.firstName} builds and breaks personal
        projects for fun.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Company Name",
        timeframe: "Month Year – Present",
        role: "Role Title",
        achievements: [
          <>One or two lines on what you did and the impact, not just duties.</>,
        ],
        images: [],
      },
      {
        company: "Previous Company",
        timeframe: "Month Year – Month Year",
        role: "Previous Role",
        achievements: [
          <>Same — specific, outcome-focused.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "Institution Name",
        description: <>Degree or field of study, Year – Year.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Skill or tool name",
        description: <>One sentence on your proficiency and what you use it for.</>,
        tags: [],
        images: [],
      },
      {
        title: "Another skill or tool",
        description: <>One sentence on your proficiency and what you use it for.</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Writing",
  title: "Write-ups and notes",
  description: `Read what ${person.name} has been up to recently`,
  // Add new posts by adding a .mdx file to src/app/blog/posts — see the
  // placeholder post already in there for the format to follow.
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Security research and dev projects by ${person.name}`,
  // Add new projects by adding a .mdx file to src/app/work/projects.
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [], // gallery is hidden from the nav (see once-ui.config.ts) — left empty
};

export { person, social, newsletter, home, about, blog, work, gallery };
