"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, FolderGit2 } from "lucide-react"
import { PROJECTS } from "@/lib/data"
import Image from "next/image"

export function Projects() {
    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all group hover:-translate-y-1"
                        >
                            <div className="relative h-48 bg-muted overflow-hidden">
                                {/* Fallback image if no image provided, or use project.image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-secondary text-muted-foreground">
                                    <FolderGit2 className="h-12 w-12 opacity-50" />
                                </div>
                                {/* 
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                /> 
                */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 bg-background rounded-full hover:text-primary transition-colors"
                                        title="Live Demo"
                                    >
                                        <ExternalLink className="h-5 w-5" />
                                    </a>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 bg-background rounded-full hover:text-primary transition-colors"
                                        title="GitHub Code"
                                    >
                                        <Github className="h-5 w-5" />
                                    </a>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-md"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="space-y-1">
                                    {project.features.slice(0, 2).map((feature, i) => (
                                        <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                            <span className="mt-1 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
