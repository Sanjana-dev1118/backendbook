
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, place, age, education, phone, email, password } = req.body;

        const exists = await User.findOne({ email });
        if (exists) return res.json({ msg: "Email already registered" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name, place, age, education, phone, email, password: hashed
        });

        res.json({ msg: "Registered successfully", user });
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.json({ msg: "User not found" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.json({ msg: "Invalid password" });

        const token = jwt.sign(
            { id: user._id, email: user.email, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ msg: "Login successful", token, user });
    } catch (err) {
        res.status(500).json(err);
    }
};
