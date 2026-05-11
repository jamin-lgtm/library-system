const express = require("express");
const router = express.Router();

const {
  createBook,
  getAllBooks,
  getBookById,
  borrowBook,
  returnBook
} = require("../controllers/book.controller");

// CREATE BOOK
router.post("/", createBook);

// GET ALL BOOKS
router.get("/", getAllBooks);

// GET SINGLE BOOK
router.get("/:id", getBookById);

// BORROW BOOK
router.post("/:id/borrow", borrowBook);

// RETURN BOOK
router.post("/:id/return", returnBook);

module.exports = router;