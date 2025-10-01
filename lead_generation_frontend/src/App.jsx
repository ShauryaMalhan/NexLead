import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './components/common/Dashboard'
import WorkspaceOnboarding from './components/common/WorkspaceOnboarding'
import Register from './components/common/Register'
import Login from './components/common/Login'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <div className="cyber-grid"></div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding/:workspaceId" element={<WorkspaceOnboarding />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App