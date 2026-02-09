"use client"

import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"
import { EDUCATION } from "@/lib/data"

export function Education() {
    return (
        <section id="education" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-3xl mx-auto grid gap-8">
                    {EDUCATION.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card border border-border p-6 rounded-xl shadow-sm flex gap-4 md:gap-6 items-start"
                        >
                            <div className="p-3 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                                <GraduationCap className="h-6 w-6" />
                            </div>

                            <div>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-2">
                                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                                    <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                                        {edu.period}
                                    </span>
                                </div>
                                <h4 className="text-lg font-medium text-muted-foreground mb-2">{edu.institution}</h4>
                                <p className="text-muted-foreground text-sm">{edu.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
