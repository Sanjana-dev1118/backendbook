const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
const { addBook, getBooks, getSingleBook, updateBook, likeBook } = require('../controllers/bookController');

router.get('/', getBooks);
router.get('/:id', getSingleBook);
router.put('/:id/like', auth, likeBook);

// admin
router.post('/', auth, admin, addBook);
router.put('/:id', auth, admin, updateBook);

module.exports = router;
