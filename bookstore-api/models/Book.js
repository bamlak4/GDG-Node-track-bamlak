// In-memory data store (for demo purposes)
let books = [
  { id: 1, title: 'The Great Gatsby', price: 10.99, author: 'F. Scott Fitzgerald' },
  { id: 2, title: 'To Kill a Mockingbird', price: 12.50, author: 'Harper Lee' },
  { id: 3, title: '1984', price: 8.99, author: 'George Orwell' }
];

let currentId = 4;

module.exports = {
  books,
  currentId
};