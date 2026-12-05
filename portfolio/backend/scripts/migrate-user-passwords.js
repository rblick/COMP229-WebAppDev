require("dotenv").config();

const argon2 = require("argon2");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/user");

async function migrate() {
    try {
        await connectDB();

        let migrated = 0;
        const users = User.collection.find(
            { password: { $type: "string" } },
            { projection: { password: 1, passwordHash: 1 } }
        );

        for await (const user of users) {
            const passwordHash = user.passwordHash ?? await argon2.hash(user.password);
            const result = await User.collection.updateOne(
                { _id: user._id, password: user.password },
                { $set: { passwordHash }, $unset: { password: "" } }
            );
            migrated += result.modifiedCount;
        }

        console.log(`Removed plaintext passwords from ${migrated} user record(s).`);
    } catch (err) {
        console.error("Password conversion failed. Check your MongoDB connection and try again.");
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

migrate();
