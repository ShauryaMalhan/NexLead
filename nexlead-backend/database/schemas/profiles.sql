-- Candidate Profiles Schema
-- Stores structured, user-provided profile data

CREATE TABLE IF NOT EXISTS candidate_profiles (
    id SERIAL PRIMARY KEY,
    workspace_id INTEGER UNIQUE REFERENCES workspaces(id) ON DELETE CASCADE,
    name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    residence VARCHAR(255),
    github VARCHAR(255),
    codeforces VARCHAR(255),
    leetcode VARCHAR(255),
    atcoder VARCHAR(255),
    codechef VARCHAR(255),
    projects JSONB DEFAULT '[]',
    skills TEXT[] DEFAULT ARRAY[]::text[],
    education JSONB DEFAULT '[]',
    certifications JSONB DEFAULT '[]',
    communities JSONB DEFAULT '[]',
    achievements JSONB DEFAULT '[]',
    publications JSONB DEFAULT '[]',
    languages TEXT[] DEFAULT ARRAY[]::text[],
    resume_file_name VARCHAR(255),
    resume_file_path TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_candidate_profiles_workspace_id ON candidate_profiles(workspace_id);

