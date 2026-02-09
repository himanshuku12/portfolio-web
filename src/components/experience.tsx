"use client"

import { motion } from "framer-motion"
import { Briefcase } from "lucide-react"
import { EXPERIENCE } from "@/lib/data"

export function Experience() {
    return (
        <section id="experience" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-8">
                    {EXPERIENCE.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line */}
                            <div className="md:hidden absolute left-2 top-0 bottom-0 w-0.5 bg-border" />

                            <div className="md:flex items-start justify-between gap-6 group">
                                {/* Date for Desktop */}
                                <div className="hidden md:block w-1/3 text-right pt-2">
                                    <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                                        {job.period}
                                    </span>
                                </div>

                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:static md:w-12 md:flex md:justify-center pt-2">
                                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background z-10 relative">
                                        <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20" />
                                    </div>
                                    {/* Desktop Vertical Line */}
                                    <div className="hidden md:block absolute top-8 bottom-[-2rem] w-0.5 bg-border group-last:hidden" />
                                </div>

                                {/* Content */}
                                <div className="flex-1 bg-background p-6 rounded-xl border border-border hover:shadow-md transition-shadow">
                                    {/* Date for Mobile */}
                                    <div className="md:hidden mb-2">
                                        <span className="text-xs font-semibold text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                                            {job.period}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 mb-2">
                                        <Briefcase className="h-4 w-4 text-primary" />
                                        <h3 className="text-xl font-bold">{job.role}</h3>
                                    </div>

                                    <h4 className="text-lg font-medium text-muted-foreground mb-4">{job.company}</h4>

                                    <p className="text-muted-foreground mb-4">{job.description}</p>

                                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                        {job.achievements.map((achievement, i) => (
                                            <li key={i}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
