import { useState, useEffect } from 'react'
import '../stylesheets/resumeAnalysis.css'

function ResumeAnalysis({ workspaceId }) {
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (workspaceId) {
      fetchAnalysis()
    }
  }, [workspaceId])

  const fetchAnalysis = async () => {
    try {
      setIsLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Please login to view analysis')
        return
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_PROFILE_WORKSPACE}/${workspaceId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      const data = await response.json()

      if (data.success) {
        const p = data.data
        setAnalysis({
          fileName: p.resume_file_name,
          name: p.name,
          contactInfo: [p.email, p.phone, p.residence].filter(Boolean),
          education: Array.isArray(p.education) ? p.education : [],
          experience: [],
          skills: Array.isArray(p.skills) ? p.skills : [],
          projects: Array.isArray(p.projects) ? p.projects : [],
          certifications: Array.isArray(p.certifications) ? p.certifications : [],
          leadership: [],
          communities: Array.isArray(p.communities) ? p.communities : [],
          achievements: Array.isArray(p.achievements) ? p.achievements : [],
          publications: Array.isArray(p.publications) ? p.publications : [],
          languages: Array.isArray(p.languages) ? p.languages : [],
          interests: [],
          other: [],
          rawText: '',
        })
      } else {
        setError(data.error || 'Failed to fetch analysis')
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running.')
      console.error('Error fetching analysis:', err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="analysis-container">
        <div className="analysis-loading">
          <div className="analysis-spinner"></div>
          <span>Analyzing resume...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="analysis-container">
        <div className="analysis-error">
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="analysis-container">
        <div className="analysis-empty">
          <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3>No Resume Analysis Available</h3>
          <p>Resume analysis will appear here once completed</p>
        </div>
      </div>
    )
  }

  return (
    <div className="analysis-container">
      <div className="analysis-header">
        <h2 className="analysis-title">Resume Analysis</h2>
        <div className="analysis-file">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>{analysis.fileName}</span>
        </div>
      </div>

      <div className="analysis-content">
        <div className="analysis-section">
          <h3 className="analysis-section-title">Basic Information</h3>
          <div className="analysis-grid">
            <div className="analysis-card">
              <h4>Name</h4>
              <p>{analysis.name || 'Not available'}</p>
            </div>
          </div>
        </div>

        {analysis.contactInfo && analysis.contactInfo.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Contact Information</h3>
            <div className="analysis-card full-width">
              <div className="analysis-tags">
                {analysis.contactInfo.map((contact, index) => (
                  <span key={index} className="analysis-tag contact-tag">{contact}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {analysis.skills && analysis.skills.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Skills</h3>
            <div className="analysis-card full-width">
              <div className="analysis-tags">
                {analysis.skills.map((skill, index) => (
                  <span key={index} className="analysis-tag skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {analysis.education && analysis.education.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Education</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.education.map((edu, index) => (
                  <li key={index}>{edu}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.experience && analysis.experience.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Experience</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.experience.map((exp, index) => (
                  <li key={index}>{exp}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.projects && analysis.projects.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Projects</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.projects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.certifications && analysis.certifications.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Certifications</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.certifications.map((cert, index) => (
                  <li key={index}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.leadership && analysis.leadership.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Leadership</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.leadership.map((lead, index) => (
                  <li key={index}>{lead}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.communities && analysis.communities.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Communities & Volunteering</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.communities.map((community, index) => (
                  <li key={index}>{community}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.achievements && analysis.achievements.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Achievements & Awards</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.publications && analysis.publications.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Publications & Research</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.publications.map((pub, index) => (
                  <li key={index}>{pub}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.languages && analysis.languages.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Languages</h3>
            <div className="analysis-card full-width">
              <div className="analysis-tags">
                {analysis.languages.map((lang, index) => (
                  <span key={index} className="analysis-tag language-tag">{lang}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {analysis.interests && analysis.interests.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Interests & Hobbies</h3>
            <div className="analysis-card full-width">
              <div className="analysis-tags">
                {analysis.interests.map((interest, index) => (
                  <span key={index} className="analysis-tag interest-tag">{interest}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {analysis.other && analysis.other.length > 0 && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Additional Information</h3>
            <div className="analysis-card full-width">
              <ul className="analysis-list">
                {analysis.other.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {analysis.rawText && (
          <div className="analysis-section">
            <h3 className="analysis-section-title">Full Text Preview</h3>
            <div className="analysis-card full-width">
              <div className="analysis-raw-text">
                {analysis.rawText.substring(0, 3000)}...
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeAnalysis
