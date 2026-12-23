export type Job = { company: string; client: string; when: string; points: string[]; image: string };

export const profile = {
  name: "Balasubramaniyan A",
  role: "React.js and Next.js frontend developer",
  summary: "5+ years building scalable, responsive web apps for insurance, banking, digital media and publishing.",
  email: "bala.annadurai.dev@gmail.com",
  linkedin: "https://linkedin.com/in/balasubramaniyan-a-dynamic",
  location: "Chennai / Bangalore, India",
};

export const jobs: Job[] = [
  { company: "Cspire Digital, deployed to TCS", image: "/projects/insurance.svg", client: "USAA insurance platform", when: "Aug 2024 – Aug 2026",
    points: ["Migrated a legacy Classic application to React and Redux Toolkit.", "Integrated complex REST APIs for policy and account data.", "Reduced unnecessary renders with memoization.", "Built reusable Formik forms, tested with Jest and React Testing Library."] },
  { company: "SRM Technology", image: "/projects/news.svg", client: "The Federal, news and video platform", when: "Jan 2023 – Jun 2023",
    points: ["Built news and video-streaming modules with React Bootstrap 5.", "Delivered video feeds, subscriptions, event registration and dashboards."] },
  { company: "Xerago Software", image: "/projects/banking.svg", client: "Citibank UAE banking portals", when: "Apr 2021 – Sep 2022",
    points: ["Built responsive product landing and campaign pages.", "Supported multilingual and right-to-left Arabic layouts.", "Applied on-page SEO and structured metadata."] },
  { company: "Integra Software Solutions", image: "/projects/books.svg", client: "IOPP digital publishing", when: "Nov 2019 – Jan 2021",
    points: ["Built mobile-first book-discovery interfaces.", "Added custom pagination, lazy loading and code splitting with React.lazy and Suspense."] },
];

export const skills = {
  Frontend: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "React Bootstrap"],
  "State, forms and data": ["Redux Toolkit", "React Hooks", "Formik", "React Query", "REST", "GraphQL"],
  Backend: ["Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt"],
  "Testing and tools": ["Jest", "React Testing Library", "Git", "npm", "Postman", "Chrome DevTools"],
  "AI tools": ["GitHub Copilot", "AI Assistant"],
};

export const education = [
  "M.Sc. Computer Science, Dhanraj Baid Jain College, Chennai (2015 – 2017)",
  "B.Sc. Computer Science, SNS Rajalakshmi College, Coimbatore (2012 – 2015)",
];
