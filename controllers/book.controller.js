const Book = require("../models/Book");

/**
 * CREATE BOOK 
 */
exports.createBook = async (req, res) => {
  try {
    const { title, isbn, authors } = req.body;

    // prevent duplicate ISBN
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({ message: "ISBN already exists" });
    }

    const book = await Book.create({
      title,
      isbn,
      authors
    });

    res.status(201).json({
      message: "Book created successfully",
      book
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * GET ALL BOOKS (with populate)
 */
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find()
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json(books);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * GET ONE BOOK
 */
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * BORROW BOOK
 */
exports.borrowBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId, attendantId, returnDate } = req.body;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.status === "OUT") {
      return res.status(400).json({ message: "Book already borrowed" });
    }

    book.status = "OUT";
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;

    await book.save();

    const updatedBook = await Book.findById(id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json({
      message: "Book borrowed successfully",
      book: updatedBook
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * RETURN BOOK
 */
exports.returnBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.status === "IN") {
      return res.status(400).json({ message: "Book is already returned" });
    }

    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();

    res.status(200).json({
      message: "Book returned successfully",
      book
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};