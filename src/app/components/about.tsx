import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="space-y-6 text-muted-foreground">
        <p className="text-lg leading-relaxed">
          I’m <strong>Thejas R</strong>, a passionate and results-driven Computer Science Engineering undergraduate with a strong focus on full-stack development, data analytics, and machine learning. With hands-on experience in building dynamic, scalable web applications and transforming complex data into actionable insights, I thrive at the intersection of creativity and technology.
        </p>
        <p className="text-lg leading-relaxed">
          My technical toolkit spans both frontend and backend development, including proficiency in Python, SQL, JavaScript, React.js, Next.js, and Prisma. I’ve built robust server-side applications and intuitive user interfaces using frameworks like Django and Flask, while also leveraging tools like Pandas, Power BI, and Matplotlib to craft data-driven visualizations and performance dashboards.
        </p>
        <p className="text-lg leading-relaxed">
          {/* I am a fast learner who enjoys working in collaborative, agile environments and takes pride in writing clean, efficient code. I’m driven by the opportunity to create meaningful digital products that solve real-world problems, enhance user experience, and push the boundaries of innovation. */}
        </p>
      </div>
    </Section>
  );
}