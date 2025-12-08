const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
const { createRental, getUserRentals, returnBook } = require('../controllers/rentalController');

router.post('/', auth, createRental);
router.get('/my', auth, getUserRentals);
router.put('/return/:id', auth, returnBook);

module.exports = router;
