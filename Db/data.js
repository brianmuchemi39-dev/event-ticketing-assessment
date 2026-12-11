
import fs from 'fs';
import path from 'path';

// Locate the JSON database
const dbPath = path.join(process.cwd(), 'Db', 'db.json');

// Read data from db.json
const database = JSON.parse(
    fs.readFileSync(dbPath, 'utf-8')
);

// Export database for use in controllers
export default database;
