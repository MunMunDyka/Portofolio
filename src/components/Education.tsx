import { GraduationCap, Users } from 'lucide-react'

export default function Education() {
    return (
        <section>
            <div className="container">
                <p className="section-label">Background</p>
                <h2 className="section-title">Education & Organization</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Education Card */}
                    <div className="card">
                        <div className="w-14 h-14 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                            <GraduationCap className="w-7 h-7 text-[var(--primary)]" />
                        </div>

                        <p className="text-sm text-[var(--accent)] font-medium mb-3">
                            2021 - Present
                        </p>

                        <h3 className="text-2xl font-bold mb-3">
                            Institut Teknologi Batam
                        </h3>

                        <p className="text-lg text-[var(--text-secondary)] mb-6">
                            S1 Sistem Informasi
                        </p>
                    </div>

                    {/* Organization Card */}
                    <div className="card">
                        <div className="w-14 h-14 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center mb-6">
                            <Users className="w-7 h-7 text-[var(--accent)]" />
                        </div>

                        <p className="text-sm text-[var(--accent)] font-medium mb-3">
                            Organization
                        </p>

                        <h3 className="text-2xl font-bold mb-3">
                            HMSI ITEBA
                        </h3>

                        <p className="text-lg text-[var(--text-secondary)]">
                            Himpunan Mahasiswa Sistem Informasi Institut Teknologi Batam
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
