const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    publicationYear: Number,
    genre: String,
    isbn: String,
    available: { type: Boolean, default: true },
    likes: { type: Number, default: 0 }
});

module.exports = mongoose.model("Book", bookSchema);
