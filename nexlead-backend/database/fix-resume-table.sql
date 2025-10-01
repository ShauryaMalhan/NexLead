-- Fix resume_analyses table by adding missing columns
-- Run this with: psql -U postgres -d nexlead_db -f fix-resume-table.sql

-- Add missing columns to resume_analyses table
ALTER TABLE resume_analyses 
ADD COLUMN IF NOT EXISTS leadership TEXT[],
ADD COLUMN IF NOT EXISTS communities TEXT[],
ADD COLUMN IF NOT EXISTS achievements TEXT[],
ADD COLUMN IF NOT EXISTS publications TEXT[],
ADD COLUMN IF NOT EXISTS languages TEXT[],
ADD COLUMN IF NOT EXISTS interests TEXT[],
ADD COLUMN IF NOT EXISTS other TEXT[],
ADD COLUMN IF NOT EXISTS section_order TEXT[],
ADD COLUMN IF NOT EXISTS raw_text TEXT;

-- Verify the table structure
\d resume_analyses;
