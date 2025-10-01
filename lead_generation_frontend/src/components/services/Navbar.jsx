import { useState, useEffect } from 'react'
import '../stylesheets/navbar.css'

function Navbar() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token')
        
        if (!token) {
          setUser(null)
          setIsLoading(false)
          return
        }

        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_AUTH_ME}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        })
        
        const data = await response.json()
        
        if (data.success) {
          setUser(data.data)
        } else {
          localStorage.removeItem('user')
          localStorage.removeItem('token')
          setUser(null)
        }
      } catch (err) {
        console.error('Error fetching user:', err)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUser()
  }, [])

  const handleLogout = () => {
    setUser(null)
    localStorage.clear()
    
    window.location.href = '/login'
  }
  return (
    <header className="navbar-container">
      <div className="navbar-content">
        <div className="navbar-brand" onClick={() => window.location.href = '/'}>
          <div className="navbar-logo">
            <span>N</span>
          </div>
          <h1 className="navbar-title">NexLead</h1>
        </div>
        
        <div className="navbar-actions">
          <button className="navbar-settings-btn">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          
          {!user ? (
            <div className="navbar-auth-buttons">
              <button 
                className="navbar-login-btn"
                onClick={() => window.location.href = '/login'}
              >
                Login
              </button>
              <button 
                className="navbar-register-btn"
                onClick={() => window.location.href = '/register'}
              >
                Register
              </button>
            </div>
          ) : (
            <div className="navbar-user-profile">
              <div className="navbar-user-avatar">
                <span>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
              </div>
              <span className={`navbar-user-name ${isLoading ? 'loading' : ''}`}>
                {isLoading ? 'Loading...' : user.name || 'User'}
              </span>
              <button 
                className="navbar-logout-btn"
                onClick={handleLogout}
                title="Logout"
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
