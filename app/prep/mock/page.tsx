import Link from 'next/link'

export default function MockInterview() {
    return (
        <div className="prep-container">
            <header className="prep-nav">
                <Link href="/prep/home" className="back-link">← Back</Link>
                <div className="logo">RaneHR<span>Interview</span></div>
                <div className="session-info">Session ID: #AI-742</div>
            </header>

            <main className="interview-layout">
                <section className="interview-main">
                    <div className="video-area card">
                        <div className="ai-interviewer">
                            <div className="avatar-circle">🤖</div>
                            <div className="speaking-indicator">
                                <span></span><span></span><span></span>
                            </div>
                            <p className="ai-question">"Tell me about a time you had to handle a complex payroll discrepancy involving multiple agencies. How did you resolve it?"</p>
                        </div>

                        <div className="user-cam glass">
                            <span>Your Camera (Preview)</span>
                        </div>
                    </div>

                    <div className="controls card">
                        <button className="btn-mic">🎙️ Start Speaking</button>
                        <button className="btn-primary">Next Question</button>
                        <button className="btn-danger">End Session</button>
                    </div>
                </section>

                <section className="interview-sidebar">
                    <div className="tips-card card">
                        <h3>AI Feedback Tips</h3>
                        <ul>
                            <li>Keep your eye contact steady.</li>
                            <li>Try to use more "STAR" method keywords.</li>
                            <li>Your speaking pace is perfect!</li>
                        </ul>
                    </div>

                    <div className="progress-card card">
                        <h3>Interview Progress</h3>
                        <div className="progress-bar">
                            <div className="fill" style={{ width: '40%' }}></div>
                        </div>
                        <p>Question 4 of 10</p>
                    </div>

                    <div className="category-list">
                        <button className="cat-btn active">HR Operations</button>
                        <button className="cat-btn">Payroll Compliance</button>
                        <button className="cat-btn">Situational HR</button>
                        <button className="cat-btn">Excel Skills</button>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .prep-container { min-height: 100vh; background: #0f172a; color: white; }
        .prep-nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem 4rem; background: rgba(30, 41, 59, 0.8); backdrop-filter: blur(10px); }
        .logo { font-size: 1.5rem; font-weight: 800; color: var(--prep-primary); }
        .logo span { color: white; }
        .back-link { color: #94a3b8; text-decoration: none; }

        .interview-layout { display: grid; grid-template-columns: 1fr 350px; gap: 2rem; padding: 2rem 4rem; height: calc(100vh - 70px); }
        
        .interview-main { display: flex; flex-direction: column; gap: 1.5rem; }
        .video-area { flex: 1; background: #1e293b; border-color: #334155; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        
        .ai-interviewer { text-align: center; max-width: 600px; }
        .avatar-circle { width: 100px; height: 100px; background: var(--prep-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin: 0 auto 2rem; box-shadow: 0 0 30px rgba(236, 72, 153, 0.4); }
        
        .speaking-indicator { display: flex; gap: 4px; justify-content: center; margin-bottom: 2rem; }
        .speaking-indicator span { width: 4px; height: 15px; background: var(--prep-primary); border-radius: 2px; animation: bounce 1s infinite alternate; }
        .speaking-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .speaking-indicator span:nth-child(3) { animation-delay: 0.4s; }
        
        @keyframes bounce { from { height: 5px; } to { height: 25px; } }
        
        .ai-question { font-size: 1.5rem; font-weight: 500; line-height: 1.4; color: #f1f5f9; }

        .user-cam { position: absolute; bottom: 20px; right: 20px; width: 200px; height: 150px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #94a3b8; }

        .controls { display: flex; justify-content: center; gap: 1.5rem; padding: 1.5rem; background: #1e293b; border-color: #334155; }
        .btn-mic { background: white; color: #1e293b; padding: 0.75rem 2rem; border-radius: 100px; font-weight: 700; }
        .btn-danger { background: #ef4444; color: white; padding: 0.75rem 2rem; border-radius: 100px; }

        .interview-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }
        .tips-card { background: #1e293b; border-color: #334155; }
        .tips-card h3 { color: #10b981; margin-bottom: 1rem; }
        .tips-card ul { padding-left: 1.25rem; color: #94a3b8; font-size: 0.9rem; }
        .tips-card li { margin-bottom: 0.75rem; }

        .progress-card { background: #1e293b; border-color: #334155; }
        .progress-bar { height: 8px; background: #334155; border-radius: 4px; margin: 1rem 0; }
        .progress-bar .fill { height: 100%; background: var(--prep-primary); border-radius: 4px; }

        .category-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .cat-btn { background: #1e293b; color: #94a3b8; border: 1px solid #334155; padding: 0.75rem; border-radius: 12px; text-align: left; }
        .cat-btn.active { background: #334155; color: white; border-color: var(--prep-primary); }
      `}</style>
        </div>
    )
}
