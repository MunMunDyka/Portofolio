import { Github, Linkedin, Instagram, Mail, MapPin } from 'lucide-react'

export default function Contact() {
    return (
        <section className="bg-[var(--bg-secondary)] pb-24">
            <div className="container">
                <p className="section-label">Get in Touch</p>
                <h2 className="section-title">Contact</h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Left - Contact Info */}
                    <div>
                        <p className="text-xl text-[var(--text-secondary)] mb-10 leading-relaxed">
                            Interested in working together? Feel free to reach out.
                            I'm always open to new opportunities.
                        </p>

                        <div className="space-y-6">
                            <a
                                href="mailto:andhika.alka@email.com"
                                className="flex items-center gap-4 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center group-hover:bg-[var(--primary)]/20 transition-colors">
                                    <Mail className="w-5 h-5 text-[var(--primary)]" />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--text-muted)]">Email</p>
                                    <p className="font-medium">andhika.alka@email.com</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]">
                                <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-[var(--accent)]" />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--text-muted)]">Location</p>
                                    <p className="font-medium">Batam, Indonesia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Social Links */}
                    <div>
                        <p className="text-lg text-[var(--text-muted)] mb-8">Connect with me</p>

                        <div className="space-y-4">
                            <a
                                href="https://github.com/AndhikaAlka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all"
                            >
                                <Github className="w-6 h-6" />
                                <span className="font-medium">GitHub</span>
                            </a>

                            <a
                                href="https://linkedin.com/in/andhika-alka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all"
                            >
                                <Linkedin className="w-6 h-6" />
                                <span className="font-medium">LinkedIn</span>
                            </a>

                            <a
                                href="https://instagram.com/andhika_alka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--primary)] transition-all"
                            >
                                <Instagram className="w-6 h-6" />
                                <span className="font-medium">Instagram</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-20 pt-10 border-t border-[var(--border)] text-center">
                    <p className="text-[var(--text-muted)]">
                        © 2024 Andhika Laksmana Putra Alka. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    )
}
