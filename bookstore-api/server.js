const express = require('express');
const bookRoutes = require('./routes/bookRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/books', bookRoutes);

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Bookstore API is running' });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.url}`
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});