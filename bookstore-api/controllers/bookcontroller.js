const { books, currentId } = require('../models/Book');

// Get all books
const getAllBooks = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

// Get single book by ID
const getBookById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    
    if (!book) {
      return res.status(404).json({
        error: 'Book not found',
        message: `Book with ID ${id} does not exist`
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    next(error);
  }
};

// Create a new book
const createBook = (req, res) => {
  try {
    const { title, price, author } = req.body;
    
    const newBook = {
      id: currentId,
      title,
      price: parseFloat(price),
      author: author || 'Unknown Author'
    };
    
    books.push(newBook);
    currentId++;
    
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: newBook
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook
};