import { Download, Mail } from 'lucide-react'

export default function Hero() {
    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="min-h-screen flex items-center">
            <div className="container">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Left - Text Content */}
                    <div>
                        <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                            <span className="gradient-text">Andhika Laksmana</span> 
                            <br />
                            <span>Putra Alka</span>
                        </h1>

                        <p className="text-2xl text-[var(--text-secondary)] mb-6">
                            Software Developer
                        </p>

                        <p className="text-lg text-[var(--text-muted)] mb-12 leading-relaxed max-w-md">
                            S1 Sistem Informasi • Institut Teknologi Batam
                        </p>
                        <p>
                        </p>
                        <div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <button onClick={scrollToContact} className="btn btn-primary">
                                <Mail size={20} />
                                Contact Me
                            </button>
                            <a href="/cv.pdf" className="btn btn-secondary" target="_blank">
                                <Download size={20} />
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* Right - Profile Image */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="profile-container w-72 lg:w-96 animate-float">
                            <div className="profile-glow" /> 
                            <div className="profile-image">
                                <img
                                    src="/profile.jpg"
                                    alt="Andhika Laksmana Putra Alka"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.parentElement!.innerHTML = '<span class="text-6xl">👨‍💻</span>';
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
