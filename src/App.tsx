
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import './index.css'

type Tab = 'dashboard' | 'resume' | 'matcher' | 'interview' | 'tracker'

type Application = {
  id: number
  company: string
  role: string
  status: string
  date: string
}

function App() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [resume, setResume] = useState('')
  const [job, setJob] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  // Load saved applications from localStorage
  const [applications, setApplications] = useState<Application[]>(() => {
    try {
      const saved = localStorage.getItem('careerai-applications')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Save applications whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        'careerai-applications',
        JSON.stringify(applications)
      )
    } catch (error) {
      console.error('Could not save applications:', error)
    }
  }, [applications])

  // Job match score
  const matchScoreText = result.match(
    /Estimated Match Percentage[\s\S]{0,200}?(\d{1,3})\s*%/i
  )

  const matchScore = matchScoreText
    ? Math.min(100, Number(matchScoreText[1]))
    : null

  // AI API Function
  async function askAI(task: string, content: string) {
    if (!content.trim()) {
      setResult('Please enter the required information first.')
      return
    }

    setLoading(true)
    setResult('AI is processing your request...')

    try {
      const response = await fetch('https://careerai-backend-kjg4.onrender.com/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ task, content }),
      })

      const raw = await response.text()

      if (!raw) {
        throw new Error(
          'Empty response from server. Please check the backend terminal.'
        )
      }

      let data: { result?: string; error?: string }

      try {
        data = JSON.parse(raw)
      } catch {
        throw new Error(
          'Invalid server response. Please restart the backend.'
        )
      }

      if (!response.ok) {
        throw new Error(data.error || 'AI request failed.')
      }

      setResult(data.result || 'No AI response generated.')
    } catch (error) {
      setResult(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Navigation
  const nav: [Tab, string][] = [
    ['dashboard', 'Dashboard'],
    ['resume', 'Resume Analyzer'],
    ['matcher', 'Job Matcher'],
    ['interview', 'Interview Prep'],
    ['tracker', 'Application Tracker'],
  ]

  // Add Job Application
  function addApplication() {
    if (!company.trim() || !role.trim()) {
      alert('Please enter company name and job role.')
      return
    }

    const newApplication: Application = {
      id: Date.now(),
      company: company.trim(),
      role: role.trim(),
      status: 'Applied',
      date: new Date().toLocaleDateString(),
    }

    setApplications(prev => [...prev, newApplication])

    setCompany('')
    setRole('')
  }

  // Update application status
  function updateApplicationStatus(id: number, status: string) {
    setApplications(prev =>
      prev.map(app =>
        app.id === id ? { ...app, status } : app
      )
    )
  }

  // Delete application
  function deleteApplication(id: number) {
    setApplications(prev =>
      prev.filter(app => app.id !== id)
    )
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>
          Career<span>AI</span>
        </h2>

        <p className="side-label">WORKSPACE</p>

        {nav.map(([id, label]) => (
          <button
            key={id}
            className={tab === id ? 'nav active' : 'nav'}
            onClick={() => {
              setTab(id)
              setResult('')
            }}
          >
            {label}
          </button>
        ))}

        <div className="side-bottom">
          AI Career Assistant
          <br />
          Your career companion
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <p className="eyebrow">CAREER DEVELOPMENT PLATFORM</p>
            <h1>{nav.find(([id]) => id === tab)?.[1]}</h1>
          </div>

          <span className="status">● AI Powered</span>
        </header>

        {/* DASHBOARD */}

        {tab === 'dashboard' && (
          <>
            <section className="welcome">
              <p>WELCOME TO CAREERAI</p>

              <h2>Build your career with confidence.</h2>

              <p>
                Analyze your resume, discover job matches and prepare for
                interviews with AI.
              </p>

              <button
                className="primary"
                onClick={() => setTab('resume')}
              >
                Analyze my resume →
              </button>
            </section>

            <div className="cards">
              {[
                [
                  '01',
                  'Resume Analyzer',
                  'Discover strengths and improve your resume.',
                  'resume',
                ],
                [
                  '02',
                  'Job Matcher',
                  'Compare your skills with job requirements.',
                  'matcher',
                ],
                [
                  '03',
                  'Interview Prep',
                  'Generate role-specific interview questions.',
                  'interview',
                ],
                [
                  '04',
                  'Application Tracker',
                  'Keep your job applications organized.',
                  'tracker',
                ],
              ].map(([num, title, desc, id]) => (
                <button
                  className="feature"
                  key={id}
                  onClick={() => setTab(id as Tab)}
                >
                  <span>{num}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <b>Open tool →</b>
                </button>
              ))}
            </div>
          </>
        )}

        {/* RESUME ANALYZER */}

        {tab === 'resume' && (
          <section className="panel">
            <h2>AI Resume Analyzer</h2>

            <p>
              Paste your resume to receive detailed AI-powered career
              feedback.
            </p>

            <textarea
              value={resume}
              onChange={e => setResume(e.target.value)}
              placeholder="Paste your complete resume text here..."
            />

            <button
              className="primary"
              disabled={loading}
              onClick={() =>
                askAI(
                  `Analyze the following resume professionally for a 2027 batch B.Tech fresher.

Use the current date: December 2026.

Provide these sections:

1. RESUME SUMMARY
2. STRENGTHS
3. WEAKNESSES
4. EXISTING TECHNICAL SKILLS
5. RECOMMENDED SKILLS TO LEARN
6. INTERNSHIP EXPERIENCE REVIEW
7. PROJECT REVIEW
8. ATS FRIENDLINESS
9. DATE AND FORMATTING CHECK
10. ACTIONABLE IMPROVEMENTS

IMPORTANT RULES:
- Analyze only the information actually present in the resume.
- Never invent skills, experience, tools, achievements or project features.
- Distinguish existing skills from recommended skills.
- Do not assume the candidate knows TensorFlow, PyTorch or other unlisted tools.
- Recognize Python, SQL, HTML, CSS, JavaScript, Power BI, Streamlit and GitHub as listed skills.
- Recognize TF-IDF, Cosine Similarity and SQLite as technologies mentioned in the AI Learning Assistant project.
- Consider expected graduation year 2027.
- Check internship dates using December 2026 as the current date.
- Do not incorrectly flag past dates as future dates.
- Give practical suggestions suitable for a fresher.
- Use simple, professional English.
- Do not exaggerate the candidate's experience.
- Never invent numerical metrics, accuracy, users, datasets or achievements.
- If metrics are unavailable, recommend what the candidate can measure.
- Describe project features as claims from the resume, not independently verified facts.
- Do not assume an internship was virtual unless stated.
- Do not call an internship completed unless its completion is confirmed.
Return clear headings and bullet points.`,
                  resume
                )
              }
            >
              {loading ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </section>
        )}

        {/* JOB MATCHER */}

        {tab === 'matcher' && (
          <section className="panel">
            <h2>AI Job Matcher</h2>

            <p>
              Compare your resume with a job description and identify
              relevant skills.
            </p>

            <label>Resume / Skills</label>

            <textarea
              value={resume}
              onChange={e => setResume(e.target.value)}
              placeholder="Paste your resume or skills..."
            />

            <label>Job Description</label>

            <textarea
              value={job}
              onChange={e => setJob(e.target.value)}
              placeholder="Paste the job description..."
            />

            <button
              className="primary"
              disabled={loading}
              onClick={() =>
                askAI(
                  `Act as a professional fresher recruitment job matching assistant.

Compare the candidate resume with the job description.

Provide:
1. Estimated match percentage with a brief explanation.
2. Matching skills.
3. Missing or underdeveloped skills.
4. Relevant project and internship experience.
5. Skills to improve.
6. Practical recommendations for applying.

Rules:
- Use only the information supplied.
- Never invent qualifications or experience.
- Clearly distinguish existing skills from suggested skills.
- Be realistic for a fresher.
- Do not assume soft skills such as problem-solving,
  teamwork or communication unless explicitly mentioned.
- Do not calculate match percentage using unsupported assumptions.
- Explain that match percentage is an approximate AI estimate,
  not an objective hiring score.
- Separate required skills from preferred skills.
- Do not guarantee selection.
- Write the score using the exact heading "Estimated Match Percentage: XX%".`,

                  `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${job}`
                )
              }
            >
              {loading ? 'Matching...' : 'Find Job Match'}
            </button>
          </section>
        )}

        {/* INTERVIEW PREPARATION */}

        {tab === 'interview' && (
          <section className="panel">
            <h2>Interview Preparation</h2>

            <p>
              Generate role-specific interview questions with sample
              answers and preparation tips.
            </p>

            <input
              value={role}
              onChange={e => setRole(e.target.value)}
              placeholder="Enter job role (e.g. Data Analyst)"
            />

            <button
              className="primary"
              disabled={loading}
              onClick={() =>
                askAI(
                  `Generate 10 beginner-friendly interview questions for the given job role.

For each question provide:
1. Interview question.
2. Short and simple sample answer.
3. One preparation tip.

Include a mix of technical, HR and practical questions.
Use clear, easy-to-understand English.
Keep answers suitable for a fresher.

Important rules:
- Do not invent the candidate's projects, teamwork or internship tasks.
- Do not claim the candidate knows tools unless they appear in the supplied resume.
- Label hypothetical answers as examples.
- Keep answers concise and easy to understand.`,
                  `${role}\n\nCandidate Resume:\n${resume}`
                )
              }
            >
              {loading ? 'Generating...' : 'Generate Questions'}
            </button>
          </section>
        )}

        {/* APPLICATION TRACKER */}

        {tab === 'tracker' && (
          <section className="panel">
            <h2>Application Tracker</h2>

            <p>
              Keep track of the jobs you have applied for.
            </p>

            <input
              value={company}
              onChange={e => setCompany(e.target.value)}
              placeholder="Company name"
            />

            <input
              value={role}
              onChange={e => setRole(e.target.value)}
              placeholder="Job role"
            />

            <button
              className="primary"
              onClick={addApplication}
            >
              Add Application
            </button>

            <h3>Your Applications ({applications.length})</h3>

            {applications.map(app => (
              <div className="application" key={app.id}>
                <div>
                  <strong>{app.company}</strong>
                  <p>{app.role}</p>
                  <small>Added: {app.date}</small>
                </div>

                <select
                  value={app.status}
                  onChange={e =>
                    updateApplicationStatus(app.id, e.target.value)
                  }
                  aria-label={`Status for ${app.company}`}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <button
                  type="button"
                  onClick={() => deleteApplication(app.id)}
                  aria-label={`Delete ${app.company} application`}
                >
                  Delete
                </button>
              </div>
            ))}

            {applications.length === 0 && (
              <p>No applications added yet.</p>
            )}
          </section>
        )}

        {/* AI RESULTS */}

        {result && (
          <section className="result" aria-live="polite">
            <div className="result-header">
              <div>
                <p className="eyebrow">CAREERAI INSIGHTS</p>
                <h2>AI Analysis Report</h2>
              </div>
              <span className="status">● AI Generated</span>
            </div>

            {tab === 'matcher' && matchScore !== null && (
              <div className="score-card">
                <h3>Job Match Score</h3>

                <div className="score-chart">
                  <ResponsiveContainer width="100%" height={190}>
                    <PieChart>
                      <Pie
                        data={[
                          { value: matchScore },
                          { value: 100 - matchScore },
                        ]}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={82}
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        <Cell fill="#2563eb" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="score-number">
                    {matchScore}%
                  </div>
                </div>

                <p>Estimated resume and job description match</p>
              </div>
            )}

            <div className="ai-output">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </section>
        )}

        <footer>
          CareerAI · AI-powered career support
        </footer>
      </main>
    </div>
  )
}

export default App
