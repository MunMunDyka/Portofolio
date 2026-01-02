import {
    Code2,
    Palette,
    Brain,
    Database,
    Layout,
    Figma,
    FileCode,
    Cpu
} from 'lucide-react'

const skills = [
    { name: 'React', icon: Code2, color: '#61dafb' },
    { name: 'TypeScript', icon: FileCode, color: '#3178c6' },
    { name: 'Tailwind', icon: Palette, color: '#38bdf8' },
    { name: 'Vite', icon: Layout, color: '#646cff' },
    { name: 'Python', icon: Brain, color: '#3776ab' },
    { name: 'Machine Learning', icon: Cpu, color: '#22d3ee' },
    { name: 'Figma', icon: Figma, color: '#f24e1e' },
    { name: 'Database', icon: Database, color: '#8b5cf6' },
]

export default function Skills() {
    return (
        <section>
            <div className="container">
                <p className="section-label">Expertise</p>
                <h2 className="section-title">Skills & Technologies</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill) => (
                        <div key={skill.name} className="skill-card">
                            <div
                                className="skill-icon"
                                style={{ background: `linear-gradient(135deg, ${skill.color}40 0%, ${skill.color}20 100%)` }}
                            >
                                <skill.icon className="w-7 h-7" style={{ color: skill.color }} />
                            </div>
                            <h3 className="font-semibold text-lg">{skill.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
