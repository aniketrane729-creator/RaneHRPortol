import Link from 'next/link'

export default function HRSidebar() {
  const menuItems = [
    { name: 'Dashboard', icon: '📊', path: '/hr/dashboard' },
    { name: 'Employees', icon: '👥', path: '/hr/employees' },
    { name: 'Attendance', icon: '🕒', path: '/hr/attendance' },
    { name: 'Leave Management', icon: '🏖️', path: '/hr/leave' },
    { name: 'Payroll & Incentives', icon: '💰', path: '/hr/payroll' },
    { name: 'Document Center', icon: '📄', path: '/hr/documents' },
    { name: 'Notifications', icon: '📢', path: '/hr/notices' },
    { name: 'Helpdesk', icon: '🛠️', path: '/hr/tickets' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-text">RaneHR<span>Portal</span></span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link key={item.path} href={item.path} className="nav-item">
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <span className="name">John Doe</span>
            <span className="role">HR Manager</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .sidebar {
          width: 280px;
          background: #1e293b;
          color: white;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          position: fixed;
          left: 0;
          top: 0;
        }
        .sidebar-logo {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 3rem;
          padding-left: 0.5rem;
        }
        .logo-text span {
          color: #3b82f6;
        }
        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          color: #94a3b8;
          text-decoration: none;
          transition: all 0.2s;
        }
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .nav-icon {
          font-size: 1.25rem;
        }
        .sidebar-footer {
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .user-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .avatar {
          width: 40px;
          height: 40px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        .user-info {
          display: flex;
          flex-direction: column;
        }
        .name {
          font-size: 0.9rem;
          font-weight: 600;
        }
        .role {
          font-size: 0.75rem;
          color: #94a3b8;
        }
      `}</style>
    </aside>
  )
}
