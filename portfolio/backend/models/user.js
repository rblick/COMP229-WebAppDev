const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    email: String,
    passwordHash: { type: String, select: false, required: true },
    created: Date,
    updated: Date
});

userSchema.index({ email: 1 }, {
    unique: true,
    partialFilterExpression: { email: { $type: "string" } },
    collation: { locale: "en", strength: 2 }
});

module.exports = mongoose.model("User", userSchema);