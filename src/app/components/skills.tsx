import { Section } from "./section";
import { Database, Atom, Braces, Server, GitBranch, Cloud } from "lucide-react";
import Link from "next/link";
import type { SVGProps } from "react";

// Updated PythonIcon with the latest SVG path data for the Python logo.
const PythonIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    {...props}
  >
    <title>Python</title>
    <path d="M14.25.18c-.9.04-1.75.16-2.57.35-2.3.53-2.72 1.16-2.72 2.63v1.53h5.44v.51H7.72c-1.45 0-2.67.1-3.76.46-2.25.7-3.2 1.7-3.2 3.76v1.53c0 2.28 1.53 3.5 3.35 3.76 1.53.22 3.06.3 4.57.3h.51c1.45 0 2.67 1.2 2.67 2.63v3.07c0 1.45-1.2 2.67-2.67 2.67h-1.53c-1.45 0-2.67-1.2-2.67-2.67v-.51H3.35v.51c0 1.45.1 2.67.46 3.76.7 2.25 1.7 3.2 3.76 3.2h1.53c2.28 0 3.5-1.53 3.76-3.35.22-1.53.3-3.06.3-4.57v-.51c0-1.45 1.2-2.67 2.63-2.67h3.07c1.45 0 2.67 1.2 2.67 2.67v1.53c0 1.45-1.2 2.67-2.67 2.67h-.51v1.53h.51c1.45 0 2.67-.1 3.76-.46 2.25-.7 3.2-1.7 3.2-3.76v-1.53c0-2.28-1.53-3.5-3.35-3.76-1.53-.22-3.06-.3-4.57-.3h-.51c-1.45 0-2.67-1.2-2.67-2.63V2.63c0-1.45 1.2-2.67 2.67-2.67h1.53c1.45 0 2.67 1.2 2.67 2.67v.51h2.67v-.51c0-1.45-.1-2.67-.46-3.76-.7-2.25-1.7-3.2-3.76-3.2h-1.53c-2.28 0-3.5 1.53-3.76 3.35-.22 1.53-.3 3.06-.3 4.57v.51c0 1.45-1.2 2.67-2.63 2.67h-3.07c-1.45 0-2.67-1.2-2.67-2.67V2.63c0-1.45 1.2-2.67 2.67-2.67h.51V.18h-.51z"/>
  </svg>
);

const skillsToDisplay = [
  { name: "Python", Icon: PythonIcon, websiteUrl: "https://www.python.org/" },
  { name: "Django", Icon: Server, websiteUrl: "https://www.djangoproject.com/" },
  { name: "JavaScript", Icon: Braces, websiteUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "React", Icon: Atom, websiteUrl: "https://react.dev/" },
  { name: "Node.js", Icon: Server, websiteUrl: "https://nodejs.org/" },
  { name: "SQL", Icon: Database, websiteUrl: "https://en.wikipedia.org/wiki/SQL" },
  { name: "Next.js", Icon: Atom, websiteUrl: "https://nextjs.org/" }, // Using Atom icon for Next.js
  { name: "Prisma", Icon: Database, websiteUrl: "https://www.prisma.io/" }, // Using Database icon for Prisma
  { name: "TypeScript", Icon: Braces, websiteUrl: "https://www.typescriptlang.org/" },
  { name: "Express.js", Icon: Server, websiteUrl: "https://expressjs.com/" },
  { name: "PostgreSQL", Icon: Database, websiteUrl: "https://www.postgresql.org/" },
  { name: "MongoDB", Icon: Database, websiteUrl: "https://www.mongodb.com/" },
  { name: "Git & GitHub", Icon: GitBranch, websiteUrl: "https://github.com/" },
  { name: "CI/CD & Vercel", Icon: Cloud, websiteUrl: "https://vercel.com/" },
];

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-stretch">
        {skillsToDisplay.map((skill) => (
          <Link
            key={skill.name}
            href={skill.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-6 rounded-lg border bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/50 aspect-square group"
            aria-label={`Learn more about ${skill.name}`}
          >
            {/* Apply common styling classes to all icons here */}
            <skill.Icon className="h-12 w-12 text-primary mb-3 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            <span className="text-md font-semibold text-center text-foreground">{skill.name}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
