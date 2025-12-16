// routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");
const { getAllUsers, deleteUser, addBook } = require("../controllers/adminController");

// Routes protected by admin middleware
router.get("/users", adminMiddleware, getAllUsers);
router.delete("/user/:id", adminMiddleware, deleteUser);
router.post("/book", adminMiddleware, addBook);

module.exports = router;
