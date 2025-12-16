const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({ msg: "Access Denied" });
    }

    // Check format "Bearer <token>"
    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ msg: "Invalid Authorization format" });
    }

    // Extract only the token part
    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ msg: "Token missing" });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // attach decoded payload
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Invalid Token" });
    }
};
