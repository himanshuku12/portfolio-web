import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t border-border py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <h3 className="text-xl font-bold tracking-tight">Himanshu Kumawat</h3>
                        <p className="text-muted-foreground text-sm">
                            Building digital experiences with code and creativity.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com/himaaa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors"
                            aria-label="GitHub"
                        >
                            <Github className="h-5 w-5" />
                        </a>
                        <a
                            href="https://linkedin.com/in/himaaa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="h-5 w-5" />
                        </a>
                        <a
                            href="mailto:webdeveloperhimanshu@gmail.com"
                            className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors"
                            aria-label="Email"
                        >
                            <Mail className="h-5 w-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Himanshu Kumawat. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
