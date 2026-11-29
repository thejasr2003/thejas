import { Section } from "./section";
import { Badge } from "../../components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  liveLink?: string;
  imageSrc?: string;
  imageAlt?: string;
  dataAiHint?: string;
};

const projectsData: Project[] = [
  {
    title: "Human Resource Management System",
    description: "Developed an enterprise HRMS covering employee management, attendance, leave, payroll, company policies, departments, roles, document access, and workforce reporting. Implemented JWT authentication, role-based access, real-time dashboards, and optimized relational data models.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Material UI", "JWT", "RBAC"],
  },
  {
    title: "Rental Management System",
    description: "Contributed to an end-to-end platform for managing projects, customers, equipment rentals, quotations, scheduling, invoices, payments, and automated billing workflows, with secure access and efficient backend APIs.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs"],
  },
  {
    title: "Admin Management System",
    description: "Built a secure enterprise administration platform with user management, activity tracking, dashboard analytics, and system operations. Improved performance with server-side rendering, pagination, lazy loading, and efficient APIs.",
    technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs"],
  },
  {
    title: "Sports Academy Management Platform",
    description: "Developed a multi-role platform for administrators, coaches, and athletes with coaching-session and tournament bookings, facility management, and analytics for revenue, bookings, athlete performance, and engagement.",
    technologies: ["React.js", "Next.js", "PostgreSQL", "Prisma", "RBAC"],
  },
  {
    title: "Sanjeevani ChatBot",
    description:
      "Developed Sanjeevani, an AI-powered Ayurvedic healthcare chatbot leveraging a pre-trained quantized LLaMA model via CTransformers, integrated with LangChain and Chainlit for precise, reliable consultations, achieving a 95% user satisfaction rate. Engineered an intuitive Chainlit-based UI with context-aware AI responses using Retrieval-Augmented Generation (RAG) and advanced NLP techniques, ensuring compliance with healthcare data privacy regulations and delivering secure, holistic wellness recommendations.",
    technologies: [
      "Python",
      "LangChain",
      "Chainlit",
      "FAISS",
      "Hugging Face",
      "CTransformers",
      "RAG",
    ],
    githubLink: "https://github.com/thejasr2003/-Sanjeevani-ChatBot-",
    liveLink: "https://sanjeevani-demo.com",
    imageSrc: "/sanjeevini.png",
    imageAlt: "Blood Bank Management System Screenshot",
    dataAiHint: "medical database",
  },
  {
    title: "Diabetes Prediction Web App",
    description:
      "Conducted EDA on the Kaggle diabetes dataset, identifying patterns and correlations to inform model development. Trained models (KNN, Random Forest, Logistic Regression) and selected the most accurate one for diabetes risk prediction. Deployed a Flask web app for real-time diabetes predictions from user-input medical data, enhancing early detection and improving healthcare accessibility through predictive analytics.",
    technologies: ["Python", "Jupyter Notebook", "Flask"],
    githubLink: "https://github.com/thejasr2003/Diabetes_Prediction",
    liveLink: "https://diabetes-prediction-demo.com",
    imageSrc: "/diabets.png",
    imageAlt: "Diabetes Prediction Web App Screenshot",
    dataAiHint: "healthcare",
  },
  {
    title: "Hand Tracking Virtual Control",
    description:
      "Developed a real-time hand-tracking application using OpenCV for video capture and MediaPipe for hand landmark detection, enabling control of system functions through hand gestures. Integrated PyAutoGUI to simulate mouse movements, clicks, and volume adjustments, implementing features such as finger counting and cursor movement while ensuring accuracy and responsiveness in different conditions.",
    technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "ComputerVision"],
    githubLink: "https://github.com/thejasr2003?tab=repositories",
    liveLink: "https://hand-tracking-demo.com",
    imageSrc: "/hand.png",
    imageAlt: "AI-Agricultural Chatbot",
    dataAiHint: "agriculture technology",
  },
  {
    title: "Admin Page",
    description:
      "I built an Admin Dashboard using Next.js and React.js for a company to manage the student hiring process. The system allows the admin to add, update, and delete student records, view detailed student profiles, and keep track of applicants. It helps the company easily manage student data in one place, making the recruitment process faster and more organized. This project improved my skills in full-stack development, working with databases using Prisma and SQL, and creating user-friendly interfaces for real-world use.",
    technologies: ["Python", "Pygame"],
    githubLink: "https://github.com/thejasr2003/nammaqa-admin",
    liveLink: "https://nammaqa-admin.vercel.app/enquiry-form",
    imageSrc: "/admine.png",
    imageAlt: "Admin Dashboard Screenshot",
    dataAiHint: "admin dashboard",
  },
  {
    title: "Hotel Management",
    description:
      "Developed a fully responsive and modern Hotel Management Dashboard using Next.js, designed to help hotel administrators efficiently manage bookings, user data, and hotel content. The platform features a secure authentication system, real-time updates, and a clean, intuitive interface that simplifies daily administrative operations. Users can view and manage room availability, customer records, and booking history through interactive components built with React and integrated seamlessly with backend data. The dashboard is optimized for performance and accessibility, ensuring a smooth user experience across all devices.",
    technologies: ["Python", "Pygame"],
    githubLink: "https://github.com/thejasr2003/hotel_management",
    liveLink: "https://hotel-management-1.vercel.app/",
    imageSrc: "/HOTEL.png",
    imageAlt: "Hotel Management Dashboard Screenshot",
    dataAiHint: "hotel management",
  },
  {
    title: "Test Assessment",
    description:
      "A dedicated module to evaluate system functionality and performance. It includes form validations, data input checks, and workflow simulations to ensure all hotel management features operate smoothly and reliably.",
    technologies: ["Python", "Pygame"],
    githubLink: "https://github.com/thejasr2003/namma_test",
    liveLink: "https://test-assessment-demo.com",
    imageSrc: "/pacman.png",
    imageAlt: "Pac-Man Game",
    dataAiHint: "retro gaming",
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-10 md:space-y-12">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="relative flex flex-col items-center pb-1 transition-all lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-muted/25 dark:lg:group-hover:bg-accent/5 lg:group-hover:shadow-lg"></div>

            {project.imageSrc && (
            <div className="z-10 mb-4">
              <Link
                href={project.githubLink || "#!"}
                target={project.githubLink ? "_blank" : "_self"}
                rel={project.githubLink ? "noopener noreferrer" : ""}
                aria-label={`View project ${project.title} on GitHub`}
                className="block rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt || `${project.title} screenshot`}
                  width={200}
                  height={120}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={project.dataAiHint || "web application"}
                />
              </Link>
            </div>
            )}

            <div className="z-10 text-center">
              <h3 className="font-medium leading-snug text-foreground">
                <div>
                  <Link
                    href={project.githubLink || "#!"}
                    target={project.githubLink ? "_blank" : "_self"}
                    rel={project.githubLink ? "noopener noreferrer" : ""}
                    className="inline-flex items-baseline font-medium leading-tight text-foreground hover:text-primary focus-visible:text-primary group/link text-base"
                    aria-label={`${project.title}${
                      project.githubLink ? " (opens in new tab)" : ""
                    }`}
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                    <span>
                      {project.title}
                      {project.githubLink && (
                        <ExternalLink className="inline-block h-3.5 w-3.5 ml-1 mb-0.5 shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 motion-reduce:transition-none text-primary/70 group-hover/link:text-primary" />
                      )}
                    </span>
                  </Link>
                </div>
              </h3>
              <p className="mt-2.5 text-sm leading-normal text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-2 flex justify-center space-x-4">
                {project.liveLink && (
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    Live Demo <ExternalLink className="ml-1 h-3.5 w-3.5" />
                  </Link>
                )}
                {project.githubLink && (
                  <Link
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    GitHub <ExternalLink className="ml-1 h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
              {project.technologies && project.technologies.length > 0 && (
                <ul
                  className="mt-3 flex flex-wrap justify-center"
                  aria-label="Technologies used"
                >
                  {project.technologies.map((tech) => (
                    <li key={tech} className="mr-1.5 mt-2">
                      <Badge
                        variant="secondary"
                        className="flex items-center rounded-full bg-primary/10 hover:bg-primary/20 px-3 py-1 text-xs font-medium leading-5 text-primary"
                      >
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
