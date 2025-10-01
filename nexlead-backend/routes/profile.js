const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Storage for candidate resumes (never delete, unique filename)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/candidate-resumes');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueId = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const safeBase = path.basename(file.originalname, path.extname(file.originalname)).replace(/[^a-z0-9-_]+/gi, '_');
    cb(null, `${safeBase}-${uniqueId}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error('Only PDF files are allowed'));
  }
});

// Create or update candidate profile (structured fields)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      workspaceId,
      name, email, phone, residence,
      github, codeforces, leetcode, atcoder, codechef,
      projects = [], skills = [], education = [], certifications = [],
      communities = [], achievements = [], publications = [], languages = []
    } = req.body;

    if (!workspaceId) {
      return res.status(400).json({ success: false, error: 'workspaceId is required' });
    }

    // Verify workspace ownership
    const ws = await pool.query('SELECT id FROM workspaces WHERE id = $1 AND owner_id = $2', [workspaceId, req.user.id]);
    if (ws.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Workspace not found or access denied' });
    }

    // Manual upsert without relying on unique constraint
    const existing = await pool.query('SELECT id FROM candidate_profiles WHERE workspace_id = $1', [workspaceId]);
    let result;
    if (existing.rows.length > 0) {
      result = await pool.query(`
        UPDATE candidate_profiles SET
          name = $2,
          email = $3,
          phone = $4,
          residence = $5,
          github = $6,
          codeforces = $7,
          leetcode = $8,
          atcoder = $9,
          codechef = $10,
          projects = $11::jsonb,
          skills = $12::text[],
          education = $13::jsonb,
          certifications = $14::jsonb,
          communities = $15::jsonb,
          achievements = $16::jsonb,
          publications = $17::jsonb,
          languages = $18::text[],
          updated_at = CURRENT_TIMESTAMP
        WHERE workspace_id = $1
        RETURNING *;
      `, [
        workspaceId,
        name || null,
        email || null,
        phone || null,
        residence || null,
        github || null,
        codeforces || null,
        leetcode || null,
        atcoder || null,
        codechef || null,
        JSON.stringify(projects),
        Array.isArray(skills) ? skills : [],
        JSON.stringify(education),
        JSON.stringify(certifications),
        JSON.stringify(communities),
        JSON.stringify(achievements),
        JSON.stringify(publications),
        Array.isArray(languages) ? languages : []
      ]);
    } else {
      result = await pool.query(`
        INSERT INTO candidate_profiles (
          workspace_id, name, email, phone, residence,
          github, codeforces, leetcode, atcoder, codechef,
          projects, skills, education, certifications,
          communities, achievements, publications, languages
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
          $11::jsonb, $12::text[], $13::jsonb, $14::jsonb,
          $15::jsonb, $16::jsonb, $17::jsonb, $18::text[]
        )
        RETURNING *;
      `, [
        workspaceId,
        name || null,
        email || null,
        phone || null,
        residence || null,
        github || null,
        codeforces || null,
        leetcode || null,
        atcoder || null,
        codechef || null,
        JSON.stringify(projects),
        Array.isArray(skills) ? skills : [],
        JSON.stringify(education),
        JSON.stringify(certifications),
        JSON.stringify(communities),
        JSON.stringify(achievements),
        JSON.stringify(publications),
        Array.isArray(languages) ? languages : []
      ]);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('Create/Update profile error:', err);
    res.status(500).json({ success: false, error: 'Failed to save profile' });
  }
});

// Upload resume for a candidate profile (store, never delete)
router.post('/upload-resume', authenticateToken, upload.single('resume'), async (req, res) => {
  try {
    const { workspaceId } = req.body;
    if (!workspaceId) {
      return res.status(400).json({ success: false, error: 'workspaceId is required' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Resume file is required' });
    }

    const ws = await pool.query('SELECT id FROM workspaces WHERE id = $1 AND owner_id = $2', [workspaceId, req.user.id]);
    if (ws.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Workspace not found or access denied' });
    }

    const updated = await pool.query(`
      UPDATE candidate_profiles
      SET resume_file_name = $2,
          resume_file_path = $3,
          updated_at = CURRENT_TIMESTAMP
      WHERE workspace_id = $1
      RETURNING *;
    `, [
      workspaceId,
      req.file.originalname,
      req.file.path
    ]);

    res.json({ success: true, data: updated.rows[0] });
  } catch (err) {
    console.error('Upload resume error:', err);
    res.status(500).json({ success: false, error: 'Failed to upload resume' });
  }
});

// Get candidate profile
router.get('/workspace/:workspaceId', authenticateToken, async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const ws = await pool.query('SELECT id FROM workspaces WHERE id = $1 AND owner_id = $2', [workspaceId, req.user.id]);
    if (ws.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Workspace not found or access denied' });
    }

    const result = await pool.query('SELECT * FROM candidate_profiles WHERE workspace_id = $1', [workspaceId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'No profile found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ success: false, error: 'Failed to get profile' });
  }
});

module.exports = router;

