import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-lg leading-relaxed">I’m <strong>Thejas R</strong>, a full-stack software engineer with 1.8 years of professional experience designing and building scalable web applications using React.js, Next.js, Node.js, and SQL.</p>
        <p className="text-lg leading-relaxed">My work spans REST API development, secure JWT authentication, role-based access control, responsive interfaces, and relational database design. I focus on clean architecture, performance, and practical software that improves real business workflows.</p>
      </div>
    </Section>
  );
}
