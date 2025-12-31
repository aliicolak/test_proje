import { useState, useEffect } from 'react'

function App() {
    const [profile, setProfile] = useState(null)
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([
            fetch('/api/profile/').then(r => r.json()),
            fetch('/api/projects/').then(r => r.json())
        ])
            .then(([profileData, projectsData]) => {
                setProfile(profileData)
                setProjects(projectsData)
                setLoading(false)
            })
            .catch(err => {
                console.error('API Error:', err)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Yükleniyor...</p>
            </div>
        )
    }

    return (
        <div className="app">
            <header className="hero">
                <div className="hero-content">
                    <div className="avatar">👨‍💻</div>
                    <h1>{profile?.name || 'Ali Çolak'}</h1>
                    <p className="title">{profile?.title || 'Full Stack Developer'}</p>
                    <p className="bio">{profile?.bio}</p>

                    <div className="skills">
                        {profile?.skills?.map((skill, i) => (
                            <span key={i} className="skill-tag">{skill}</span>
                        ))}
                    </div>

                    <div className="social-links">
                        <a href={profile?.social?.github} target="_blank" rel="noopener">GitHub</a>
                        <a href={profile?.social?.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                        <a href={`mailto:${profile?.social?.email}`}>Email</a>
                    </div>
                </div>
            </header>

            <section className="projects">
                <h2>Projeler</h2>
                <div className="project-grid">
                    {projects.map(project => (
                        <div key={project.id} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="tech-stack">
                                {project.tech?.map((t, i) => (
                                    <span key={i} className="tech-tag">{t}</span>
                                ))}
                            </div>
                            {project.url && (
                                <a href={project.url} className="project-link" target="_blank" rel="noopener">
                                    Görüntüle →
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer">
                <p>© 2025 {profile?.name}. DeployHub ile deploy edildi 🚀</p>
            </footer>
        </div>
    )
}

export default App
