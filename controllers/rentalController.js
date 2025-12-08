const Rental = require('../models/Rental');
const Book = require('../models/Book');

exports.createRental = async (req, res) => {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book.available) return res.json({ msg: "Book already rented" });

    book.available = false;
    await book.save();

    const rental = await Rental.create({
        userId: req.user.id,
        bookId
    });

    res.json(rental);
};

exports.getUserRentals = async (req, res) => {
    const rentals = await Rental.find({ userId: req.user.id }).populate("bookId");
    res.json(rentals);
};

exports.returnBook = async (req, res) => {
    const rental = await Rental.findById(req.params.id);
    rental.returnDate = new Date();
    await rental.save();

    const book = await Book.findById(rental.bookId);
    book.available = true;
    await book.save();

    res.json({ msg: "Book returned successfully" });
};
