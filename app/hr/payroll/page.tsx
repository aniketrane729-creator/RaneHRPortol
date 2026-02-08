import HRSidebar from '../../../components/HRSidebar'

export default function PayrollModule() {
    const agencyData = [
        { name: 'Randstad', headcount: 45, status: 'Processing', amount: '₹1,245,000' },
        { name: 'Teamlease', headcount: 32, status: 'Paid', amount: '₹890,000' },
        { name: 'Quess', headcount: 28, status: 'Validation', amount: '₹750,000' },
        { name: 'Innov', headcount: 15, status: 'Pending', amount: '₹420,000' },
    ]

    return (
        <div className="dashboard-container">
            <HRSidebar />
            <main className="main-content">
                <header className="content-header">
                    <div>
                        <h1>Payroll & Incentive Module</h1>
                        <p>Manage salary uploads and agency-wise payouts</p>
                    </div>
                    <div className="actions">
                        <button className="btn-secondary">Download Report</button>
                        <button className="btn-primary">Upload Bulk Payouts</button>
                    </div>
                </header>

                <div className="payroll-grid">
                    <section className="upload-section card">
                        <h3>Quick Upload</h3>
                        <div className="dropzone">
                            <span className="icon">📁</span>
                            <p>Drag & drop Salary/Incentive Excel file here</p>
                            <button className="btn-outline">Browse Files</button>
                        </div>

                        <div className="recent-uploads">
                            <h4>Recent Uploads</h4>
                            <div className="upload-item">
                                <span>Jan_Incentives_V1.xlsx</span>
                                <span className="status success">Processed</span>
                            </div>
                            <div className="upload-item">
                                <span>Vendor_Innov_Feb.csv</span>
                                <span className="status info">Validating</span>
                            </div>
                        </div>
                    </section>

                    <section className="agency-payouts card">
                        <h3>Agency Wise Status</h3>
                        <table className="agency-table">
                            <thead>
                                <tr>
                                    <th>Agency</th>
                                    <th>Headcount</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {agencyData.map(agency => (
                                    <tr key={agency.name}>
                                        <td><strong>{agency.name}</strong></td>
                                        <td>{agency.headcount}</td>
                                        <td>{agency.amount}</td>
                                        <td><span className={`status-pill ${agency.status.toLowerCase()}`}>{agency.status}</span></td>
                                        <td><button className="text-btn">Details</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </div>

                <section className="incentive-tracking card">
                    <div className="section-header">
                        <h3>Incentive Distribution (AI Optimized)</h3>
                        <span className="badge">New Alpha Feature</span>
                    </div>
                    <p>Distribution analysis based on performance metrics and agency contracts.</p>
                    <div className="chart-placeholder">
                        {/* Imagine a beautiful chart here */}
                        <div className="bar" style={{ height: '60%' }}></div>
                        <div className="bar" style={{ height: '80%' }}></div>
                        <div className="bar" style={{ height: '45%' }}></div>
                        <div className="bar" style={{ height: '90%' }}></div>
                        <div className="bar" style={{ height: '70%' }}></div>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .dashboard-container { display: flex; background: #f8fafc; min-height: 100vh; }
        .main-content { margin-left: 280px; flex: 1; padding: 2.5rem; }
        .content-header { display: flex; justify-content: space-between; margin-bottom: 2.5rem; }
        h1 { font-size: 1.8rem; font-weight: 700; color: #0f172a; }
        p { color: #64748b; }

        .payroll-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin-bottom: 2rem; }
        
        .upload-section .dropzone {
          border: 2px dashed #e2e8f0;
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          margin: 1.5rem 0;
          background: #f1f5f9;
        }
        .dropzone .icon { font-size: 2rem; display: block; margin-bottom: 1rem; }
        .dropzone p { font-size: 0.9rem; margin-bottom: 1rem; }

        .recent-uploads h4 { font-size: 0.9rem; color: #64748b; margin-bottom: 1rem; }
        .upload-item { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #f1f5f9; font-size: 0.85rem; }
        .status.success { color: #10b981; }
        .status.info { color: #3b82f6; }

        .agency-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        .agency-table th { text-align: left; padding: 1rem; color: #64748b; font-size: 0.8rem; border-bottom: 1px solid #f1f5f9; }
        .agency-table td { padding: 1rem; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
        
        .status-pill { padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; }
        .status-pill.paid { background: #dcfce7; color: #166534; }
        .status-pill.processing { background: #fef9c3; color: #854d0e; }
        .status-pill.validation { background: #dbeafe; color: #1e40af; }
        .status-pill.pending { background: #f1f5f9; color: #475569; }

        .chart-placeholder {
          height: 150px;
          display: flex;
          align-items: flex-end;
          gap: 1.5rem;
          padding-top: 2rem;
          justify-content: center;
        }
        .bar { width: 30px; background: #3b82f6; border-radius: 4px 4px 0 0; transition: height 0.3s; }
        .bar:hover { background: #2563eb; }
        
        .badge { background: #ede9fe; color: #7c3aed; padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; }
      `}</style>
        </div>
    )
}
