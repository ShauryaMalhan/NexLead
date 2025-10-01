const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Get all workspaces for a user
router.get('/', authenticateToken, async (req, res) => {
  try {
    // Get workspaces for the authenticated user
    const result = await pool.query(`
      SELECT 
        w.*,
        u.name as owner_name
      FROM workspaces w
      LEFT JOIN users u ON w.owner_id = u.id
      WHERE w.owner_id = $1
      ORDER BY w.created_at DESC
    `, [req.user.id]);
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error fetching workspaces:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch workspaces'
    });
  }
});

// Create a new workspace
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, purpose, color = 'sidebar-indicator-blue' } = req.body;
    
    if (!name || !purpose) {
      return res.status(400).json({
        success: false,
        error: 'Name and purpose are required'
      });
    }

    // User is available from authentication middleware

    const result = await pool.query(`
      INSERT INTO workspaces (name, purpose, owner_id, color)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `, [name, purpose, req.user.id, color]);

    // Website analysis trigger removed per new workflow

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating workspace:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create workspace'
    });
  }
});

// Update a workspace
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, purpose, color, settings } = req.body;

    const result = await pool.query(`
      UPDATE workspaces 
      SET name = COALESCE($1, name),
          purpose = COALESCE($2, purpose),
          color = COALESCE($3, color),
          settings = COALESCE($4, settings),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
    `, [name, purpose, color, settings ? JSON.stringify(settings) : null, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Workspace not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating workspace:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update workspace'
    });
  }
});

// Delete a workspace
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      DELETE FROM workspaces 
      WHERE id = $1 AND owner_id = $2
      RETURNING *
    `, [id, req.user.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Workspace not found'
      });
    }

    res.json({
      success: true,
      message: 'Workspace deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting workspace:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete workspace'
    });
  }
});

// Get workspace by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      SELECT 
        w.*,
        u.name as owner_name,
        COUNT(l.id) as lead_count
      FROM workspaces w
      LEFT JOIN users u ON w.owner_id = u.id
      LEFT JOIN leads l ON w.id = l.workspace_id
      WHERE w.id = $1
      GROUP BY w.id, u.name
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Workspace not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching workspace:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch workspace'
    });
  }
});

module.exports = router;
