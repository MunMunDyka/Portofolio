import { Briefcase, ImageIcon } from 'lucide-react'

const experiences = [
    {
        year: '2024',
        title: 'AI Development Intern',
        company: 'Infinite Learning Indonesia',
        description: 'Developing AI-powered solutions and machine learning models.',
        images: [
            { label: 'Certificate', src: '/exp1-cert.jpg' },
            { label: 'Activity', src: '/exp1-activity.jpg' },
            { label: 'Project', src: '/exp1-project.jpg' },
        ]
    },
    {
        year: '2023',
        title: 'Software Developer Intern',
        company: 'Bizmann',
        description: 'Building web applications and collaborating with the development team.',
        images: [
            { label: 'Certificate', src: '/exp2-cert.jpg' },
            { label: 'Activity', src: '/exp2-activity.jpg' },
            { label: 'Project', src: '/exp2-project.jpg' },
        ]
    },
]

export default function Experience() {
    return (
        <section className="bg-[var(--bg-secondary)]">
            <div className="container">
                <p className="section-label">Career</p>
                <h2 className="section-title">Experience</h2>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <div key={index} className="card">
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                <div className="flex items-start gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                                        <Briefcase className="w-7 h-7 text-[var(--primary)]" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-[var(--accent)] font-medium mb-2">{exp.year}</p>
                                        <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                                        <p className="text-lg text-[var(--text-secondary)]">{exp.company}</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-[var(--text-secondary)] mb-8 text-lg">
                                {exp.description}
                            </p>

                            {/* 3 Image Gallery */}
                            <div className="grid grid-cols-3 gap-4">
                                {exp.images.map((img, i) => (
                                    <div key={i} className="group">
                                        <div className="image-placeholder aspect-[4/3] mb-3">
                                            <img
                                                src={img.src}
                                                alt={img.label}
                                                className="w-full h-full object-cover rounded-2xl"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.parentElement!.innerHTML = `
                            <div class="flex flex-col items-center gap-2">
                              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                <circle cx="8.5" cy="8.5" r="1.5"/>
                                <polyline points="21 15 16 10 5 21"/>
                              </svg>
                              <span class="text-xs">${img.label}</span>
                            </div>
                          `;
                                                }}
                                            />
                                        </div>
                                        <p className="text-sm text-[var(--text-muted)] text-center">{img.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
