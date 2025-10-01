const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Database configuration
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'nexlead_db',
    password: process.env.DB_PASSWORD || 'password',
    port: process.env.DB_PORT || 5432,
});

async function setupDatabase() {
    try {
        console.log('🚀 Setting up NexLead database...');
        
        // Read and execute the main schema
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
        
        // Split by \i commands and execute each file
        const lines = schemaSQL.split('\n');
        for (const line of lines) {
            if (line.trim().startsWith('\\i')) {
                const filePath = line.replace('\\i', '').trim();
                const fullPath = path.join(__dirname, filePath);
                
                if (fs.existsSync(fullPath)) {
                    console.log(`📄 Executing ${filePath}...`);
                    const fileSQL = fs.readFileSync(fullPath, 'utf8');
                    await pool.query(fileSQL);
                } else {
                    console.log(`⚠️  File not found: ${filePath}`);
                }
            }
        }
        
        console.log('✅ Database setup completed successfully!');
        
    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        throw error;
    } finally {
        await pool.end();
    }
}

// Run migration if needed
async function runMigration() {
    try {
        console.log('🔄 Running database migration...');
        
        const migrationPath = path.join(__dirname, 'migrate.sql');
        const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
        
        await pool.query(migrationSQL);
        console.log('✅ Migration completed successfully!');
        
    } catch (error) {
        console.error('❌ Migration failed:', error.message);
        throw error;
    } finally {
        await pool.end();
    }
}

// Export functions
module.exports = { setupDatabase, runMigration };

// Run setup if this file is executed directly
if (require.main === module) {
    const command = process.argv[2];
    
    if (command === 'migrate') {
        runMigration();
    } else {
        setupDatabase();
    }
}
