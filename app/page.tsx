import Link from 'next/link'

export default function Home() {
  return (
    <div className="landing-page">
      <header className="glass landing-header">
        <div className="logo">RaneHR<span>Pro</span></div>
        <nav>
          <Link href="/login">Login</Link>
          <Link href="/about">About Us</Link>
          <button className="btn-primary">Get Started</button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1 className="animate-fade-in">Unified Platform for <span className="text-gradient">HR Excellence</span> & <span className="text-gradient-2">Career Growth</span></h1>
          <p className="hero-subtitle">Manage your workforce with precision and prepare the next generation of HR professionals.</p>

          <div className="portal-cards">
            {/* PART 1: HR PORTAL */}
            <div className="portal-card hr-portal-card card animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="icon">🏢</div>
              <h2>HR Management Portal</h2>
              <p>For Companies & HR Teams. Attendance, Payroll, Employee Lifecycle, and Helpdesk.</p>
              <Link href="/hr/dashboard" className="btn-line">Go to HR Portal →</Link>
            </div>

            {/* PART 2: PREPARATION WEBSITE */}
            <div className="portal-card prep-portal-card card animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="icon">🎓</div>
              <h2>HR Preparation Hub</h2>
              <p>For Freshers & Learners. Courses, Interview Prep, Resume Builder, and Mock Tests.</p>
              <Link href="/prep/home" className="btn-line">Enter Prep Hub →</Link>
            </div>
          </div>
        </section>

        <section className="features-grid">
          {/* Admin Panel Link for Demo */}
          <div className="admin-shortcut card">
            <span className="badge">Admin Only</span>
            <h3>System Control Panel</h3>
            <p>Manage users, content, and system configuration.</p>
            <Link href="/admin/login">Admin Login</Link>
          </div>
        </section>
      </main>

      <style jsx>{`
        .landing-page {
          min-height: 100vh;
          background: radial-gradient(circle at top left, #f1f5f9 0%, #e2e8f0 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .landing-header {
          width: 90%;
          max-width: 1200px;
          margin: 20px auto;
          padding: 1rem 2rem;
          border-radius: 100px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 20px;
          z-index: 1000;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
        }
        .logo span {
          color: var(--foreground);
        }
        nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        nav a {
          text-decoration: none;
          color: var(--foreground);
          font-weight: 500;
        }
        .hero {
          text-align: center;
          padding: 6rem 2rem;
          max-width: 1000px;
        }
        h1 {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: #1e293b;
        }
        .text-gradient {
          background: linear-gradient(to right, #6366f1, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .text-gradient-2 {
          background: linear-gradient(to right, #ec4899, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: #64748b;
          margin-bottom: 4rem;
        }
        .portal-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .portal-card {
          padding: 3rem;
          text-align: left;
          transition: transform 0.3s ease;
          border: 2px solid transparent;
        }
        .portal-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary);
        }
        .hr-portal-card {
          border-bottom: 4px solid var(--hr-accent);
        }
        .prep-portal-card {
          border-bottom: 4px solid var(--prep-primary);
        }
        .icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        h2 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }
        .btn-line {
          margin-top: 2rem;
          display: inline-block;
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
        }
        .admin-shortcut {
          margin-top: 4rem;
          padding: 2rem;
          border-style: dashed;
        }
        .badge {
          background: #ffe4e6;
          color: #f43f5e;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
        }
      `}</style>
    </div>
  )
}
