const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    place: String,
    age: Number,
    education: String,
    phone: String,
    email: { type: String, unique: true },
    password: String,
    isAdmin: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
