import '../stylesheets/sidebar.css'

function Sidebar({ workspaces, onDeleteWorkspace, isLoading, error, isCollapsed, onToggleCollapse, selectedWorkspace, onSelectWorkspace }) {

  return (
    <aside className={`sidebar-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {isCollapsed && (
        <button 
          className="sidebar-fab-toggle"
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg 
            width="18" 
            height="18" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            className={`sidebar-toggle-icon ${isCollapsed ? 'rotated' : ''}`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      <div className="sidebar-content">
        <div className="sidebar-header">
          <div className="sidebar-title-section">
            <h2 className="sidebar-title">Workspaces</h2>
            {!isCollapsed && <span className="sidebar-workspace-count">{workspaces.length}</span>}
          </div>
          <button 
            className="sidebar-toggle-btn"
            onClick={onToggleCollapse}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg 
              width="16" 
              height="16" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              className={`sidebar-toggle-icon ${isCollapsed ? 'rotated' : ''}`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        
        {isCollapsed ? (
          workspaces && workspaces.length > 0 ? (
            <div className="sidebar-collapsed-placeholder" title={`${workspaces.length} workspaces`}>
              <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          ) : null
        ) : (
        <div className="sidebar-workspaces-list">
          {isLoading ? (
            <div className="sidebar-loading">
              <div className="sidebar-spinner"></div>
              <span>Loading workspaces...</span>
            </div>
          ) : error ? (
            <div className="sidebar-error">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          ) : workspaces.length === 0 ? (
            null
          ) : (
            workspaces.map((workspace) => (
            <div
              key={workspace.id}
              className={`sidebar-workspace-card ${selectedWorkspace?.id === workspace.id ? 'selected' : ''}`}
              onClick={() => onSelectWorkspace(workspace)}
            >
              <div className="sidebar-workspace-content">
                <div className="sidebar-workspace-info">
                  <div className={`sidebar-workspace-indicator ${workspace.color}`}></div>
                  {!isCollapsed && (
                    <div className="sidebar-workspace-details">
                      <h3>{workspace.name}</h3>
                      <p>{workspace.purpose}</p>
                      <p className="sidebar-workspace-date">
                        Created {workspace.created_at ? new Date(workspace.created_at).toLocaleDateString() : 'Recently'}
                      </p>
                    </div>
                  )}
                </div>
                {!isCollapsed && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteWorkspace(workspace.id)
                    }}
                    className="sidebar-workspace-delete"
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            ))
          )}
        </div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
