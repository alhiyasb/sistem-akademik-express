const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);
const dbName = 'edu_pweb'; 

let db;

async function connectDB() {
    try {
        if (!db) {
            await client.connect();
            db = client.db(dbName);
            console.log(`[SUCCESS] Database MongoDB terhubung: "${dbName}"`);
        }
        return db;
    } catch (error) {
        console.error('[ERROR] Gagal menyambung ke MongoDB:', error.message);
        process.exit(1);
    }
}

function getDB() {
    if (!db) {
        throw new Error("[ERROR] Database belum terhubung!");
    }
    return db;
}

module.exports = { connectDB, getDB };