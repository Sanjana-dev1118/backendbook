const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
    rentalDate: { type: Date, default: Date.now },
    returnDate: { type: Date }
});

module.exports = mongoose.model("Rental", rentalSchema);
