import Link from 'next/link'

export default function PrepHome() {
  const categories = [
    { title: 'HR Operations', items: 12, color: '#3b82f6' },
    { title: 'Payroll & Compliance', items: 8, color: '#ec4899' },
    { title: 'Excel for HR', items: 15, color: '#10b981' },
    { title: 'AI Tools for HR', items: 6, color: '#8b5cf6' },
    { title: 'Recruitment', items: 10, color: '#f59e0b' },
  ]

  return (
    <div className="prep-container">
      <header className="prep-nav">
        <div className="logo">RaneHR<span>Prep</span></div>
        <nav>
          <Link href="/prep/courses">Courses</Link>
          <Link href="/prep/interview">Interview Prep</Link>
          <Link href="/prep/resume">Resume Builder</Link>
          <Link href="/prep/mock">Mock Interview</Link>
          <Link href="/prep/quiz">Quiz</Link>
        </nav>
        <div className="user-area">
          <span className="score">XP: 1,250</span>
          <div className="avatar">👤</div>
        </div>
      </header>

      <main className="prep-content">
        <section className="welcome">
          <h1>Master the Art of <span className="text-highlight">HR Management</span></h1>
          <p>Learn, practice, and get hired with our comprehensive HR preparation tools.</p>

          <div className="search-bar card">
            <input type="text" placeholder="Search for courses, interview questions, or templates..." />
            <button className="btn-primary">Search</button>
          </div>
        </section>

        <section className="learning-paths">
          <div className="section-header">
            <h2>Recommended Courses</h2>
            <Link href="/prep/courses" className="view-all">View All →</Link>
          </div>
          <div className="course-grid">
            {categories.map((cat) => (
              <div key={cat.title} className="course-card card">
                <div className="course-icon" style={{ backgroundColor: cat.color + '20', color: cat.color }}>🎓</div>
                <h3>{cat.title}</h3>
                <p>{cat.items} modules • Certificate Included</p>
                <button className="btn-outline">Start Learning</button>
              </div>
            ))}
          </div>
        </section>

        <section className="prep-tools-grid">
          <div className="tool-card resume-builder card">
            <div className="content">
              <h3>Resume Builder</h3>
              <p>Create professional HR resumes with our ready-to-use templates.</p>
              <button className="btn-primary">Build My Resume</button>
            </div>
            <div className="illustration">📄</div>
          </div>

          <div className="tool-card mock-interview card">
            <div className="content">
              <h3>AI Mock Interview</h3>
              <p>Practice situational HR questions with our AI-powered feedback system.</p>
              <button className="btn-accent">Try Now</button>
            </div>
            <div className="illustration">🤖</div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .prep-container {
          min-height: 100vh;
          background: #fafafa;
        }
        .prep-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem 4rem;
          background: white;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .logo { font-size: 1.5rem; font-weight: 800; color: var(--prep-primary); }
        .logo span { color: #1f2937; }
        
        .prep-nav nav { display: flex; gap: 2.5rem; }
        .prep-nav nav a { 
          text-decoration: none; 
          color: #4b5563; 
          font-weight: 500;
          transition: color 0.2s;
        }
        .prep-nav nav a:hover { color: var(--prep-primary); }
        
        .user-area { display: flex; align-items: center; gap: 1.5rem; }
        .score { font-weight: 700; color: #10b981; background: #ecfdf5; padding: 4px 12px; border-radius: 20px; }

        .prep-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }
        .welcome { text-align: center; margin-bottom: 5rem; }
        .welcome h1 { font-size: 3.5rem; margin-bottom: 1.5rem; color: #111827; }
        .text-highlight { color: var(--prep-primary); }
        
        .search-bar {
          max-width: 700px;
          margin: 2rem auto;
          display: flex;
          padding: 0.5rem;
          border-radius: 100px;
        }
        .search-bar input {
          flex: 1;
          border: none;
          padding: 0 1.5rem;
          font-size: 1rem;
          outline: none;
        }
        .search-bar button { border-radius: 100px; }

        .course-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .course-card {
          padding: 2rem;
          transition: transform 0.2s;
        }
        .course-card:hover { transform: translateY(-5px); }
        .course-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .course-card h3 { margin-bottom: 0.5rem; font-size: 1.1rem; }
        .course-card p { font-size: 0.85rem; color: #6b7280; margin-bottom: 1.5rem; }
        .btn-outline {
          width: 100%;
          background: none;
          border: 1px solid #e5e7eb;
          padding: 0.6rem;
          border-radius: 8px;
          font-size: 0.9rem;
        }
        .btn-outline:hover { background: #f9fafb; border-color: #d1d5db; }

        .prep-tools-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-top: 5rem;
        }
        .tool-card {
          display: flex;
          padding: 3rem;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
        }
        .tool-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
        .tool-card p { margin-bottom: 2rem; color: #4b5563; }
        .illustration { font-size: 5rem; opacity: 0.8; }
        
        .resume-builder { border-left: 6px solid var(--prep-primary); }
        .mock-interview { border-left: 6px solid var(--prep-accent); }
        
        .btn-accent { background: var(--prep-accent); color: white; padding: 0.75rem 1.5rem; border-radius: 8px; }
      `}</style>
    </div>
  )
}
