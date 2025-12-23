const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook
} = require('../controllers/bookcontroller');
const { validateBook } = require('../middleware/validation');

// GET all books
router.get('/', getAllBooks);

// GET single book by ID
router.get('/:id', getBookById);

// POST create new book
router.post('/', validateBook, createBook);

module.exports = router;