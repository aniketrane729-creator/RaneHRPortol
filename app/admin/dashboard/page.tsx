import HRSidebar from '../../../components/HRSidebar' // We can reuse the sidebar structure but maybe with different items

export default function AdminDashboard() {
    return (
        <div className="admin-container">
            <div className="admin-sidebar glass">
                <div className="logo">RaneAdmin<span>Panel</span></div>
                <nav>
                    <div className="nav-group">MANAGEMENT</div>
                    <a href="#" className="active">User Roles</a>
                    <a href="#">Company Settings</a>
                    <div className="nav-group">CONTENT</div>
                    <a href="#">Courses Manager</a>
                    <a href="#">Question Bank</a>
                    <a href="#">Templates</a>
                    <div className="nav-group">SYSTEM</div>
                    <a href="#">Reports</a>
                    <a href="#">Audit Logs</a>
                </nav>
            </div>

            <main className="admin-content">
                <header>
                    <h2>System Overview</h2>
                    <div className="server-status">
                        <span className="dot"></span> Server: Online
                    </div>
                </header>

                <section className="admin-stats">
                    <div className="admin-stat-card card">
                        <h4>Total Users</h4>
                        <div className="number">1,402</div>
                        <div className="stat-desc">52 active now</div>
                    </div>
                    <div className="admin-stat-card card">
                        <h4>Course Enrollments</h4>
                        <div className="number">843</div>
                        <div className="stat-desc">+12 today</div>
                    </div>
                    <div className="admin-stat-card card">
                        <h4>Tickets Open</h4>
                        <div className="number">5</div>
                        <div className="stat-desc">3 critical</div>
                    </div>
                </section>

                <section className="user-management card">
                    <div className="section-header">
                        <h3>Recent User Registrations</h3>
                        <button className="btn-small">Manage All</button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Aniket Rane</td>
                                <td><span className="role-badge admin">Admin</span></td>
                                <td><span className="status-badge active">Active</span></td>
                                <td>Jan 20, 2024</td>
                                <td><button>Edit</button></td>
                            </tr>
                            <tr>
                                <td>Priya Sharma</td>
                                <td><span className="role-badge hr">HR Manager</span></td>
                                <td><span className="status-badge active">Active</span></td>
                                <td>Jan 22, 2024</td>
                                <td><button>Edit</button></td>
                            </tr>
                            <tr>
                                <td>Rahul Kumar</td>
                                <td><span className="role-badge employee">Employee</span></td>
                                <td><span className="status-badge exit">Exit</span></td>
                                <td>Dec 10, 2023</td>
                                <td><button>Edit</button></td>
                            </tr>
                        </tbody>
                    </table>
                </section>
            </main>

            <style jsx>{`
        .admin-container {
          display: flex;
          background: #0f172a;
          color: #f8fafc;
          min-height: 100vh;
        }
        .admin-sidebar {
          width: 260px;
          padding: 2rem;
          background: rgba(30, 41, 59, 0.5);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
        }
        .logo { font-size: 1.5rem; font-weight: 800; margin-bottom: 3rem; }
        .logo span { color: #3b82f6; }
        
        .nav-group {
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748b;
          margin: 1.5rem 0 0.75rem 0;
          letter-spacing: 0.05em;
        }
        nav a {
          display: block;
          padding: 0.75rem 0;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.2s;
        }
        nav a:hover, nav a.active { color: #3b82f6; }

        .admin-content { flex: 1; padding: 3rem; }
        header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; }
        .server-status { font-size: 0.8rem; color: #10b981; display: flex; align-items: center; gap: 0.5rem; }
        .dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 8px #10b981; }

        .admin-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 3rem; }
        .admin-stat-card { background: #1e293b; border-color: #334155; }
        .admin-stat-card .number { font-size: 2rem; font-weight: 800; margin: 0.5rem 0; color: #3b82f6; }
        .stat-desc { font-size: 0.8rem; color: #64748b; }

        .user-management { background: #1e293b; border-color: #334155; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        
        table { width: 100%; border-collapse: collapse; }
        th { text-align: left; padding: 1rem; color: #64748b; font-size: 0.8rem; border-bottom: 1px solid #334155; }
        td { padding: 1.25rem 1rem; border-bottom: 1px solid #334155; font-size: 0.9rem; }
        
        .role-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; }
        .role-badge.admin { background: #3b82f615; color: #3b82f6; border: 1px solid #3b82f630; }
        .role-badge.hr { background: #ec489915; color: #ec4899; border: 1px solid #ec489930; }
        .role-badge.employee { background: #64748b15; color: #64748b; border: 1px solid #64748b30; }
        
        .status-badge { font-size: 0.75rem; display: flex; align-items: center; gap: 4px; }
        .status-badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; }
        .status-badge.active::before { background: #10b981; }
        .status-badge.exit::before { background: #ef4444; }
        
        .btn-small { background: #334155; color: white; padding: 6px 12px; border-radius: 6px; font-size: 0.8rem; }
        td button { background: none; color: #3b82f6; border: none; cursor: pointer; }
      `}</style>
        </div>
    )
}
