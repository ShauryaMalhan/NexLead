import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../services/Navbar'
import '../stylesheets/dashboard.css'
import '../stylesheets/onboarding.css'

function WorkspaceOnboarding() {
  const { workspaceId } = useParams()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState(0)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [residence, setResidence] = useState('')
  const [github, setGithub] = useState('')
  const [codeforces, setCodeforces] = useState('')
  const [leetcode, setLeetcode] = useState('')
  const [atcoder, setAtcoder] = useState('')
  const [codechef, setCodechef] = useState('')
  const [skills, setSkills] = useState([])
  const [languages, setLanguages] = useState([])
  const [projects, setProjects] = useState([])
  const [education, setEducation] = useState([])
  const [certifications, setCertifications] = useState([])
  const [communities, setCommunities] = useState([])
  const [achievements, setAchievements] = useState([])
  const [publications, setPublications] = useState([])
  const [resumeFile, setResumeFile] = useState(null)

  const addItem = (list, setList) => setList([...list, ''])
  const updateItem = (list, setList, idx, value) => {
    const copy = [...list]
    copy[idx] = value
    setList(copy)
  }
  const removeItem = (list, setList, idx) => {
    const copy = list.filter((_, i) => i !== idx)
    setList(copy)
  }

  const steps = [
    {
      title: 'Basic Information',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Name</label>
            <input className="dashboard-form-input" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Email</label>
            <input type="email" className="dashboard-form-input" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Phone</label>
            <input className="dashboard-form-input" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Residence</label>
            <input className="dashboard-form-input" value={residence} onChange={e=>setResidence(e.target.value)} />
          </div>
        </>
      )
    },
    {
      title: 'Profiles & Links',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">GitHub</label>
            <input className="dashboard-form-input" value={github} onChange={e=>setGithub(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Codeforces</label>
            <input className="dashboard-form-input" value={codeforces} onChange={e=>setCodeforces(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">LeetCode</label>
            <input className="dashboard-form-input" value={leetcode} onChange={e=>setLeetcode(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">AtCoder</label>
            <input className="dashboard-form-input" value={atcoder} onChange={e=>setAtcoder(e.target.value)} />
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">CodeChef</label>
            <input className="dashboard-form-input" value={codechef} onChange={e=>setCodechef(e.target.value)} />
          </div>
        </>
      )
    },
    {
      title: 'Skills & Languages',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Skills</label>
            <div className="dashboard-form-list">
              {skills.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <input className="dashboard-form-input" value={v} onChange={e=>updateItem(skills, setSkills, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove skill" onClick={()=>removeItem(skills, setSkills, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(skills, setSkills)}>+ Add Skill</button>
            </div>
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Languages</label>
            <div className="dashboard-form-list">
              {languages.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <input className="dashboard-form-input" value={v} onChange={e=>updateItem(languages, setLanguages, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove language" onClick={()=>removeItem(languages, setLanguages, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(languages, setLanguages)}>+ Add Language</button>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Projects',
      content: (
        <div className="dashboard-form-group">
          <label className="dashboard-form-label">Projects</label>
          <div className="dashboard-form-list">
              {projects.map((v, i) => (
              <div key={i} className="dashboard-form-list-row">
                <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(projects, setProjects, i, e.target.value)} />
                <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove project" onClick={()=>removeItem(projects, setProjects, i)}>🗑</button>
              </div>
            ))}
            <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(projects, setProjects)}>+ Add Project</button>
          </div>
        </div>
      )
    },
    {
      title: 'Education & Certifications',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Education</label>
            <div className="dashboard-form-list">
              {education.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(education, setEducation, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove education" onClick={()=>removeItem(education, setEducation, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(education, setEducation)}>+ Add Education</button>
            </div>
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Certifications</label>
            <div className="dashboard-form-list">
              {certifications.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(certifications, setCertifications, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove certification" onClick={()=>removeItem(certifications, setCertifications, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(certifications, setCertifications)}>+ Add Certification</button>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Communities & Achievements',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Communities</label>
            <div className="dashboard-form-list">
              {communities.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(communities, setCommunities, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove community" onClick={()=>removeItem(communities, setCommunities, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(communities, setCommunities)}>+ Add Community</button>
            </div>
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Achievements</label>
            <div className="dashboard-form-list">
              {achievements.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(achievements, setAchievements, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove achievement" onClick={()=>removeItem(achievements, setAchievements, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(achievements, setAchievements)}>+ Add Achievement</button>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Publications & Resume',
      content: (
        <>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Publications</label>
            <div className="dashboard-form-list">
              {publications.map((v, i) => (
                <div key={i} className="dashboard-form-list-row">
                  <textarea rows="2" className="dashboard-form-textarea" value={v} onChange={e=>updateItem(publications, setPublications, i, e.target.value)} />
                  <button type="button" className="onboard-icon-btn onboard-remove-btn" aria-label="Remove publication" onClick={()=>removeItem(publications, setPublications, i)}>🗑</button>
                </div>
              ))}
              <button type="button" className="onboard-icon-btn onboard-add-btn" onClick={()=>addItem(publications, setPublications)}>+ Add Publication</button>
            </div>
          </div>
          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Upload Resume (PDF)</label>
            <input id="resume-upload" type="file" accept=".pdf" style={{ display: 'none' }} onChange={e=>setResumeFile(e.target.files[0])} />
            <label htmlFor="resume-upload" className="onboard-file-btn">Choose File</label>
            {resumeFile && (
              <div className="dashboard-form-help">{resumeFile.name}</div>
            )}
          </div>
        </>
      )
    }
  ]

  const canGoBack = step > 0
  const canGoNext = step < steps.length - 1
  const progress = Math.round(((step + 1) / steps.length) * 100)

  const submitAll = async () => {
    setError('')
    setIsSubmitting(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please login to continue')
        setIsSubmitting(false)
        return
      }

      const profileRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_PROFILE}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          workspaceId,
          name, email, phone, residence,
          github, codeforces, leetcode, atcoder, codechef,
          skills, languages, projects, education, certifications,
          communities, achievements, publications
        })
      })
      const profileData = await profileRes.json()
      if (!profileData.success) throw new Error(profileData.error || 'Failed to save profile')

      if (resumeFile) {
        const fd = new FormData()
        fd.append('workspaceId', workspaceId)
        fd.append('resume', resumeFile)
        const uploadRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_PROFILE_UPLOAD_RESUME}`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: fd
        })
        const uploadData = await uploadRes.json()
        if (!uploadData.success) throw new Error(uploadData.error || 'Failed to upload resume')
      }

      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-layout">
        <main className="dashboard-main">
          <div className="dashboard-main-content">
            <div className="dashboard-header">
              <h1 className="dashboard-main-title">Workspace Onboarding</h1>
              <p className="dashboard-main-subtitle">Step {step + 1} of {steps.length} • {steps[step].title}</p>
              <div className="onboard-progress">
                <div className="onboard-progress-track">
                  <div className="onboard-progress-bar" style={{ width: `${progress}%` }}></div>
                </div>
                <div className="onboard-progress-meta">
                  <span className="onboard-progress-value">{progress}%</span>
                </div>
              </div>
              <div className="onboard-stepper">
                {steps.map((s, i) => (
                  <div key={s.title} className={`onboard-step ${i < step ? 'completed' : ''} ${i === step ? 'active' : ''}`}>
                    <div className="onboard-step-index">{i + 1}</div>
                    <div className="onboard-step-title">{s.title}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dashboard-form-card onboard-card">
              <div className="dashboard-form-content">
                <form onSubmit={(e)=>{e.preventDefault()}} className="dashboard-form">
                  {steps[step].content}

                  {error && (
                    <div className="dashboard-form-help" style={{ color: 'var(--neon-orange)' }}>{error}</div>
                  )}

                  <div className="dashboard-form-footer onboard-actions">
                    <button type="button" className="onboard-file-btn onboard-back-btn" disabled={!canGoBack || isSubmitting} onClick={()=>setStep(step-1)}>Back</button>
                    {canGoNext ? (
                      <button type="button" className="dashboard-btn dashboard-btn-primary onboard-next-btn" disabled={isSubmitting} onClick={()=>setStep(step+1)}>Next</button>
                    ) : (
                      <button type="button" className="dashboard-btn dashboard-btn-primary onboard-next-btn" disabled={isSubmitting} onClick={submitAll}>
                        {isSubmitting ? 'Saving...' : 'Finish and Go to Dashboard'}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default WorkspaceOnboarding

