import { Code2, Database, Layout, Server, Smartphone, Terminal, Globe, Cpu, GitBranch } from "lucide-react"

export const SKILLS = [
    {
        category: "Core Technologies",
        items: [
            { name: "React.js", level: 90 },
            { name: "Next.js", level: 85 },
            { name: "JavaScript", level: 90 },
            { name: "HTML5", level: 95 },
            { name: "CSS3", level: 95 },
            { name: "Tailwind CSS", level: 95 },
            { name: "Bootstrap", level: 85 },
        ],
        icon: Layout,
    },
    {
        category: "Backend & Database",
        items: [
            { name: "Node.js", level: 70 },
            { name: "Express.js", level: 75 },
            { name: "MongoDB", level: 70 },
        ],
        icon: Server,
    },
    {
        category: "State Management",
        items: [
            { name: "Redux", level: 80 },
        ],
        icon: Database, // Using Database icon as a placeholder for State Management
    },
    {
        category: "Tools & Version Control",
        items: [
            { name: "Git & GitHub", level: 85 },
            { name: "Vite", level: 90 },
            { name: "Postman", level: 80 },
            { name: "ClickUp", level: 80 },
        ],
        icon: Terminal,
    },
]

export const EXPERIENCE = [
    {
        id: 1,
        role: "Frontend Developer",
        company: "Codezion Software | Jaipur, Rajasthan",
        period: "January 2025 - Present",
        description: "Built and maintained new frontend features using modern JavaScript frameworks.",
        achievements: [
            "Built and maintained new frontend features using modern JavaScript frameworks.",
            "Collaborated with backend teams to implement API integrations, improving data flow and application performance.",
            "Technologies Used: React.js, React APIs, Next.js, Bootstrap, Tailwind CSS, JavaScript, HTML5, CSS3",
        ],
    },
]

export const PROJECTS = [
    {
        id: 1,
        title: "TaskTrackr – Task Management App",
        description: "A simple yet powerful task management tool where users can add, edit, complete, and delete tasks.",
        tags: ["React", "CRUD", "LocalStorage", "Firebase"],
        image: "/projects/tasktrackr.png", // Keeping placeholder path
        demo: "#",
        github: "#",
        features: [
            "CRUD operations (Create, Read, Update, Delete)",
            "Priority tags, due dates",
            "Local storage or Firebase backend",
        ],
    },
    {
        id: 2,
        title: "ShopSmart – E-commerce Frontend",
        description: "A modern shopping website UI with cart, filter, and product details.",
        tags: ["React", "UI/UX", "E-commerce"],
        image: "/projects/shopsmart.png", // Keeping placeholder path
        demo: "#",
        github: "#",
        features: [
            "Product list with filtering",
            "Add to cart functionality",
            "Checkout UI (no payment gateway required)",
        ],
    },
]

export const EDUCATION = [
    {
        id: 1,
        degree: "Bachelor of Arts",
        institution: "Rajasthan University",
        period: "2023 - Present",
        description: "Currently pursuing.",
    },
]

export const SOCIALS = {
    github: "https://github.com/himaaa", // Assuming from file structure/previous context
    linkedin: "https://linkedin.com/in/himaaa", // Assuming from file structure/previous context
    email: "webdeveloperhimanshu@gmail.com",
    phone: "+91 97729 21739",
}
