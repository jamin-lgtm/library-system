const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },

  isbn: { type: String, unique: true, required: true },

  // Multiple authors allowed
  authors: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author"
    }
  ],

  // Availability status
  status: {
    type: String,
    enum: ["IN", "OUT"],
    default: "IN"
  },

  // Borrowing info
  borrowedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    default: null
  },

  issuedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "LibraryAttendant",
    default: null
  },

  returnDate: {
    type: Date,
    default: null
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Book", bookSchema);