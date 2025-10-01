-- Auth Schema
-- Contains user authentication and authorization tables

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Insert sample user for testing
INSERT INTO users (email, name, password_hash) VALUES 
('shaurya@nexlead.com', 'Shaurya Malhan', '$2b$10$example_hash_here')
ON CONFLICT (email) DO NOTHING;
