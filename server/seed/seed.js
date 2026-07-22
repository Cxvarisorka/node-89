// Standalone seeder for the Tour collection.
//
// Usage (run from the server/ directory):
//   node seed/seed.js --import   -> wipes tours and inserts the seed data
//   node seed/seed.js --delete   -> removes all tours
//
// It loads MONGO_URI from the same .env used by app.js, connects,
// performs the action, then closes the connection and exits.

const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// .env sits in server/, one level up from this seed/ folder.
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const Tour = require("../models/tour.model");
const tours = require("./tours.data");

const importData = async () => {
    // Start from a clean slate so re-running doesn't create duplicates.
    await Tour.deleteMany();
    const created = await Tour.create(tours);
    console.log(`✅ ${created.length} tours imported successfully!`);
};

const deleteData = async () => {
    const { deletedCount } = await Tour.deleteMany();
    console.log(`🗑️  ${deletedCount} tours deleted successfully!`);
};

const run = async () => {
    const command = process.argv[2];

    if (!["--import", "--delete"].includes(command)) {
        console.log("Usage: node seed/seed.js --import | --delete");
        process.exit(1);
    }

    if (!process.env.MONGO_URI) {
        console.error("❌ MONGO_URI is not set. Check your .env file.");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected!");

        if (command === "--import") {
            await importData();
        } else {
            await deleteData();
        }
    } catch (err) {
        console.error("❌ Seeding failed:", err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
        process.exit();
    }
};

run();
