import Link from 'next/link'

export default function ResumeBuilder() {
    const templates = [
        { name: 'Modern HR', image: '📄' },
        { name: 'Executive Operations', image: '📄' },
        { name: 'Recruiter Pro', image: '📄' },
        { name: 'Analytical HR', image: '📄' },
    ]

    return (
        <div className="prep-container">
            <header className="prep-nav">
                <Link href="/prep/home" className="back-link">← Back to Prep Hub</Link>
                <div className="logo">RaneHR<span>Resume</span></div>
                <button className="btn-primary">Download PDF</button>
            </header>

            <main className="editor-layout">
                <section className="template-sidebar glass">
                    <h3>Choose Template</h3>
                    <div className="template-grid">
                        {templates.map(t => (
                            <div key={t.name} className="template-item">
                                <div className="preview">{t.image}</div>
                                <span>{t.name}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="resume-editor card">
                    <div className="editor-header">
                        <h2>Live Resume Editor</h2>
                        <div className="tabs">
                            <button className="active">Personal Info</button>
                            <button>Experience</button>
                            <button>Skills</button>
                            <button>Education</button>
                        </div>
                    </div>

                    <form className="editor-form">
                        <div className="input-row">
                            <div className="field">
                                <label>Full Name</label>
                                <input type="text" placeholder="John Doe" />
                            </div>
                            <div className="field">
                                <label>Job Title</label>
                                <input type="text" placeholder="HR Executive" />
                            </div>
                        </div>

                        <div className="field">
                            <label>Professional Summary</label>
                            <textarea placeholder="Tell your story..."></textarea>
                        </div>

                        <div className="experience-list">
                            <div className="section-header">
                                <h3>Work Experience</h3>
                                <button type="button" className="add-btn">+ Add Position</button>
                            </div>
                            <div className="exp-item card">
                                <div className="input-row">
                                    <input type="text" placeholder="Company Name" />
                                    <input type="text" placeholder="Duration" />
                                </div>
                                <textarea placeholder="Describe your achievements..."></textarea>
                            </div>
                        </div>
                    </form>
                </section>

                <section className="live-preview card">
                    <div className="preview-paper">
                        <div className="header">
                            <h1>JOHN DOE</h1>
                            <p>HR EXECUTIVE | 5 YEARS EXPERIENCE</p>
                        </div>
                        <div className="divider"></div>
                        <div className="section">
                            <h4>PROFILE</h4>
                            <p>Experienced HR professional specializing in recruitment and payroll compliance...</p>
                        </div>
                        <div className="section">
                            <h4>EXPERIENCE</h4>
                            <div className="item">
                                <strong>Global Tech Corp</strong> - 2021-Present
                                <p>Managed payroll for 500+ employees using SAP and AI tools...</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .prep-container { min-height: 100vh; background: #f3f4f6; }
        .prep-nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: white; border-bottom: 1px solid #e5e7eb; }
        .back-link { font-size: 0.9rem; color: #4b5563; text-decoration: none; }
        
        .editor-layout { display: grid; grid-template-columns: 240px 1fr 1fr; gap: 1rem; padding: 1rem; height: calc(100vh - 70px); }
        
        .template-sidebar { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .template-grid { display: grid; gap: 1rem; }
        .template-item { text-align: center; cursor: pointer; }
        .template-item .preview { background: white; border: 2px solid transparent; border-radius: 8px; padding: 2rem; font-size: 2rem; transition: border-color 0.2s; }
        .template-item:hover .preview { border-color: var(--prep-primary); }
        .template-item span { font-size: 0.75rem; margin-top: 0.5rem; display: block; }

        .resume-editor { overflow-y: auto; padding: 2rem; }
        .editor-header { margin-bottom: 2rem; }
        .tabs { display: flex; gap: 1rem; margin-top: 1rem; border-bottom: 1px solid #f1f5f9; }
        .tabs button { background: none; padding: 0.5rem 0; color: #64748b; position: relative; }
        .tabs button.active { color: var(--prep-primary); font-weight: 600; }
        .tabs button.active::after { content: ''; position: absolute; bottom: -1px; left: 0; width: 100%; height: 2px; background: var(--prep-primary); }

        .editor-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .field { display: flex; flex-direction: column; gap: 0.5rem; }
        label { font-size: 0.85rem; font-weight: 600; color: #475569; }
        input, textarea { padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; outline: none; }
        textarea { height: 100px; resize: none; }
        
        .add-btn { font-size: 0.8rem; color: var(--prep-primary); background: none; font-weight: 700; }
        .exp-item { padding: 1rem; border-style: dashed; }

        .live-preview { background: #525659; display: flex; justify-content: center; padding: 2rem; overflow-y: auto; }
        .preview-paper { width: 100%; max-width: 500px; background: white; padding: 3rem; box-shadow: 0 10px 25px rgba(0,0,0,0.2); min-height: 700px; color: #1f2937; }
        .preview-paper h1 { font-size: 1.5rem; margin-bottom: 0.25rem; }
        .preview-paper p { font-size: 0.75rem; color: #6b7280; }
        .divider { height: 1px; background: #e5e7eb; margin: 1.5rem 0; }
        .section { margin-bottom: 1.5rem; }
        .section h4 { font-size: 0.8rem; color: var(--prep-primary); margin-bottom: 0.5rem; letter-spacing: 0.1em; }
        .item { font-size: 0.85rem; }
      `}</style>
        </div>
    )
}
