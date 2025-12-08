const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
const { getProfile, updateProfile, getAllUsers, deleteUser } = require('../controllers/userController');

router.get('/me', auth, getProfile);
router.put('/me', auth, updateProfile);

// admin
router.get('/', auth, admin, getAllUsers);
router.delete('/:id', auth, admin, deleteUser);

module.exports = router;
