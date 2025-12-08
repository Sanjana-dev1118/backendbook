const Book = require('../models/Book');

exports.addBook = async (req, res) => {
    const book = await Book.create(req.body);
    res.json(book);
};

exports.getBooks = async (req, res) => {
    const books = await Book.find();
    res.json(books);
};

exports.getSingleBook = async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.json(book);
};

exports.updateBook = async (req, res) => {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
};

exports.likeBook = async (req, res) => {
    const book = await Book.findById(req.params.id);
    book.likes += 1;
    await book.save();
    res.json(book);
};
