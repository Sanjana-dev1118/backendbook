
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, place, age, education, phone, email, password, role } = req.body;

        const exists = await User.findOne({ email });
        if (exists) return res.json({ msg: "Email already registered" });

        const hashed = await bcrypt.hash(password, 10);

        const isAdmin = role === "admin" ? true : false;

        const user = await User.create({
            name,
            place,
            age,
            education,
            phone,
            email,
            password: hashed,
            isAdmin
        });

        const userObj = user.toObject();
        delete userObj.password;

        res.json({ msg: "Registered successfully", user: userObj });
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

        // Convert Mongoose document to plain object
        const userObj = user.toObject();
        delete userObj.password; // Remove password

        // Create JWT token
        const token = jwt.sign(
            { id: userObj._id, email: userObj.email, isAdmin: userObj.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ msg: "Login successful", token, user: userObj });
    } catch (err) {
        res.status(500).json(err);
    }
};

