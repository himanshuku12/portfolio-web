"use client"

import { motion } from "framer-motion"
import { Code, Layout, Smartphone, Zap } from "lucide-react"

const features = [
    {
        icon: Layout,
        title: "UI/UX Passion",
        description: "Deeply committed to creating intuitive and aesthetically pleasing user interfaces.",
    },
    {
        icon: Code,
        title: "Clean Code",
        description: "Writing maintainable, scalable, and efficient code using modern best practices.",
    },
    {
        icon: Zap,
        title: "Problem Solving",
        description: "Turning complex requirements into simple, elegant, and functional technical solutions.",
    },
    {
        icon: Smartphone,
        title: "Continuous Learning",
        description: "Constantly exploring new technologies and frameworks to stay ahead in web development.",
    },
]

export function About() {
    return (
        <section id="about" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-8" />
                    <p className="text-lg text-muted-foreground">
                        Front-End Developer with 8 months of experience building responsive web apps using React.js and Next.js.
                        Skilled in HTML, CSS, JavaScript, and Tailwind CSS, with a focus on clean code, performance, and user experience.
                        Quick learner and team player with a passion for modern web development skills.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-background p-6 rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
