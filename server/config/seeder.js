const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const fs = require('fs');
const Insight = require('../models/Insight');

const DATA_PATH = path.resolve(__dirname, '../data/jsondata.json');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        if (!fs.existsSync(DATA_PATH)) {
            console.error(`ERROR: jsondata.json not found at ${DATA_PATH}`);
            console.error('Place your jsondata.json file in the project root folder.');
            process.exit(1);
        }

        const raw = fs.readFileSync(DATA_PATH, 'utf-8');
        const records = JSON.parse(raw);

        await Insight.deleteMany({});
        console.log('Cleared existing data');

        const inserted = await Insight.insertMany(records, { ordered: false });
        console.log(`✓ Inserted ${inserted.length} records into MongoDB`);

        await mongoose.disconnect();
        console.log('Done. You can now start the backend.');
    } catch (err) {
        console.error('Seeder error:', err.message);
        process.exit(1);
    }
}

seed();