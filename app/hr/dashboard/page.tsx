import HRSidebar from '../../../components/HRSidebar'

export default function HRDashboard() {
    return (
        <div className="dashboard-container">
            <HRSidebar />
            <main className="main-content">
                <header className="content-header">
                    <h1>HR Management Dashboard</h1>
                    <div className="actions">
                        <button className="btn-secondary">Export Report</button>
                        <button className="btn-primary">+ Add Employee</button>
                    </div>
                </header>

                <section className="stats-grid">
                    <div className="stat-card card">
                        <span className="label">Total Employees</span>
                        <span className="value">248</span>
                        <span className="trend positive">↑ 12% from last month</span>
                    </div>
                    <div className="stat-card card">
                        <span className="label">Attendance Today</span>
                        <span className="value">94%</span>
                        <span className="trend">Normal</span>
                    </div>
                    <div className="stat-card card">
                        <span className="label">Leave Requests</span>
                        <span className="value">8</span>
                        <span className="trend pending">Needs approval</span>
                    </div>
                    <div className="stat-card card">
                        <span className="label">Payroll Status</span>
                        <span className="value">Paid</span>
                        <span className="trend positive">Jan 2024 cycles complete</span>
                    </div>
 section>

                    <section className="dashboard-main-grid">
                        <div className="recent-activity card">
                            <h3>Recent Activities</h3>
                            <ul className="activity-list">
                                <li>
                                    <span className="bullet"></span>
                                    <p>New employee onboarded: <strong>Sarah Ahmed</strong></p>
                                    <span className="time">2 hours ago</span>
                                </li>
                                <li>
                                    <span className="bullet"></span>
                                    <p>Leave request approved: <strong>Mike Ross</strong></p>
                                    <span className="time">5 hours ago</span>
                                </li>
                                <li>
                                    <span className="bullet"></span>
                                    <p>Payroll report generated for <strong>Teamlease Agency</strong></p>
                                    <span className="time">Yesterday</span>
                                </li>
                            </ul>
                        </div>

                        <div className="notices-summary card">
                            <h3>Active Notices</h3>
                            <div className="notice-item">
                                <span className="date">Feb 15</span>
                                <p>Salary Credit Announcement: Cycle 1</p>
                            </div>
                            <div className="notice-item">
                                <span className="date">Feb 20</span>
                                <p>Holiday List 2024 Updated</p>
                            </div>
                            <button className="btn-text">View all circulars →</button>
                        </div>
                    </section>
            </main>

            <style jsx>{`
        .dashboard-container {
          display: flex;
          background: #f8fafc;
          min-height: 100vh;
        }
        .main-content {
          margin-left: 280px;
          flex: 1;
          padding: 2.5rem;
        }
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
        }
        h1 {
          font-size: 1.8rem;
          font-weight: 700;
          color: #0f172a;
        }
        .actions {
          display: flex;
          gap: 1rem;
        }
        .btn-secondary {
          background: white;
          border: 1px solid #e2e8f0;
          padding: 0.75rem 1.25rem;
          border-radius: 0.5rem;
          font-weight: 600;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .stat-card .label {
          color: #64748b;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .stat-card .value {
          font-size: 1.75rem;
          font-weight: 800;
          color: #0f172a;
        }
        .trend {
          font-size: 0.75rem;
          font-weight: 600;
        }
        .trend.positive { color: #10b981; }
        .trend.pending { color: #f59e0b; }

        .dashboard-main-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }
        .activity-list {
          list-style: none;
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .activity-list li {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          position: relative;
        }
        .bullet {
          width: 8px;
          height: 8px;
          background: #3b82f6;
          border-radius: 50%;
          margin-top: 6px;
        }
        .activity-list p { font-size: 0.95rem; }
        .time { font-size: 0.8rem; color: #94a3b8; }

        .notice-item {
          display: flex;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid #f1f5f9;
        }
        .notice-item .date {
          background: #eff6ff;
          color: #3b82f6;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          min-width: 50px;
          text-align: center;
        }
        .btn-text {
          background: none;
          color: #3b82f6;
          padding: 1rem 0;
          font-weight: 600;
        }
      `}</style>
        </div>
    )
}
