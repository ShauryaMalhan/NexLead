import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../services/Navbar'
import Sidebar from '../services/Sidebar'
import ResumeAnalysis from './ResumeAnalysis'
import '../stylesheets/dashboard.css'

function Dashboard() {
  const [workspaces, setWorkspaces] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [newWorkspace, setNewWorkspace] = useState({
    name: '',
    purpose: 'Product Selling',
    websiteUrl: '',
    resumeFile: null
  })

  const [isCreating, setIsCreating] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    try {
      const v = localStorage.getItem('sidebarCollapsed')
      return v === 'true'
    } catch {
      return false
    }
  })
  const [selectedWorkspace, setSelectedWorkspace] = useState(null)
  const navigate = useNavigate()

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed
    setIsSidebarCollapsed(next)
    try { localStorage.setItem('sidebarCollapsed', String(next)) } catch {}
  }

  const purposeOptions = [
    'Product Selling',
    'Investments', 
    'Internships/Placements',
    'Services'
  ]

  const needsWebsiteUrl = []
  const needsResumeUpload = []

  const fetchWorkspaces = async () => {
    try {
      setIsLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Please login to view workspaces')
        setIsLoading(false)
        return
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_WORKSPACES}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      const data = await response.json()
      
      if (data.success) {
        setWorkspaces(data.data)
      } else {
        setError(data.error || 'Failed to fetch workspaces')
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running.')
      console.error('Error fetching workspaces:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchWorkspaces()
  }, [])

  const handleCreateWorkspace = async (e) => {
    e.preventDefault()
    if (!newWorkspace.name.trim()) return

    if (needsWebsiteUrl.includes(newWorkspace.purpose) && !newWorkspace.websiteUrl.trim()) {
      setError('Website URL is required for this purpose')
      return
    }

    try {
      setIsCreating(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Please login to create workspaces')
        setIsCreating(false)
        return
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_WORKSPACES}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newWorkspace.name.trim(),
          purpose: newWorkspace.purpose,
          websiteUrl: newWorkspace.websiteUrl.trim()
        })
      });

      const data = await response.json()

      if (data.success) {
        await fetchWorkspaces()
        setNewWorkspace({ name: '', purpose: 'Product Selling', websiteUrl: '', resumeFile: null })
        if (data.data && data.data.id) {
          navigate(`/onboarding/${data.data.id}`)
        }
      } else {
        setError(data.error || 'Failed to create workspace')
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running.')
      console.error('Error creating workspace:', err)
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteWorkspace = async (id) => {
    try {
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Please login to delete workspaces')
        return
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_WORKSPACE_DELETE}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      const data = await response.json()

      if (data.success) {
        await fetchWorkspaces()
      } else {
        setError(data.error || 'Failed to delete workspace')
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running.')
      console.error('Error deleting workspace:', err)
    }
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      
      <div className="dashboard-layout">
        <Sidebar 
          workspaces={workspaces}
          onDeleteWorkspace={handleDeleteWorkspace}
          isLoading={isLoading}
          error={error}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={toggleSidebar}
          selectedWorkspace={selectedWorkspace}
          onSelectWorkspace={setSelectedWorkspace}
        />

        <main className={`dashboard-main ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <div className="dashboard-main-content">
            <div className="dashboard-header">
              <h1 className="dashboard-main-title">Create New Workspace</h1>
              <p className="dashboard-main-subtitle">Set up a new workspace to organize your projects and manage your workflow.</p>
            </div>

            <div className="dashboard-form-card">
              <div className="dashboard-form-content">
                <form onSubmit={handleCreateWorkspace} className="dashboard-form">
                  <div className="dashboard-form-group">
                    <label htmlFor="workspace-name" className="dashboard-form-label">
                      Workspace Name
                    </label>
                    <input
                      type="text"
                      id="workspace-name"
                      value={newWorkspace.name}
                      onChange={(e) => setNewWorkspace({...newWorkspace, name: e.target.value})}
                      placeholder="Enter workspace name"
                      className="dashboard-form-input"
                      required
                    />
                  </div>

                  <div className="dashboard-form-group">
                    <label htmlFor="workspace-purpose" className="dashboard-form-label">
                      Purpose
                    </label>
                    <select
                      id="workspace-purpose"
                      value={newWorkspace.purpose}
                      onChange={(e) => setNewWorkspace({...newWorkspace, purpose: e.target.value})}
                      className="dashboard-form-select"
                    >
                      {purposeOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  {needsWebsiteUrl.includes(newWorkspace.purpose) && (
                    <div className="dashboard-form-group">
                      <label htmlFor="workspace-website" className="dashboard-form-label">
                        Website URL
                        <span className="dashboard-form-required">*</span>
                      </label>
                      <input
                        type="url"
                        id="workspace-website"
                        value={newWorkspace.websiteUrl}
                        onChange={(e) => setNewWorkspace({...newWorkspace, websiteUrl: e.target.value})}
                        placeholder="https://your-startup-website.com"
                        className="dashboard-form-input"
                        required
                      />
                      <div className="dashboard-form-help">
                        We'll scrape your website data (AI analysis coming soon)
                      </div>
                    </div>
                  )}


                  <div className="dashboard-form-footer">
                    <div className="dashboard-form-note">
                      Your workspace will be created with default settings
                    </div>
                    <button
                      type="submit"
                      disabled={isCreating || !newWorkspace.name.trim()}
                      className="dashboard-btn dashboard-btn-primary"
                    >
                      {isCreating ? (
                        <div className="dashboard-btn-loading">
                          <div className="dashboard-spinner"></div>
                          <span>Creating...</span>
                        </div>
                      ) : (
                        <div className="dashboard-btn-loading">
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          <span>Create Workspace</span>
                        </div>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {selectedWorkspace && (
              <div className="dashboard-section">
                <div className="dashboard-section-header">
                  <h2 className="dashboard-section-title">
                    Analysis for {selectedWorkspace.name}
                  </h2>
                  <p className="dashboard-section-subtitle">
                    {selectedWorkspace.purpose} • {selectedWorkspace.created_at ? new Date(selectedWorkspace.created_at).toLocaleDateString() : 'Recently'}
                  </p>
                </div>
                
                {needsResumeUpload.includes(selectedWorkspace.purpose) && (
                  <ResumeAnalysis workspaceId={selectedWorkspace.id} />
                )}
                
                {!needsResumeUpload.includes(selectedWorkspace.purpose) && (
                  <div className="analysis-container">
                    <div className="analysis-empty">
                      <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <h3>No Analysis Available</h3>
                      <p>This workspace type doesn't require additional analysis</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {!selectedWorkspace && workspaces.length > 0 && (
              <div className="dashboard-section">
                <div className="dashboard-empty-state">
                  <svg width="64" height="64" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3>Select a Workspace</h3>
                  <p>Choose a workspace from the sidebar to view its analysis and insights</p>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard