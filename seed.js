const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/product');

dotenv.config();

const sampleProducts = [
    {
        name: "Wireless Headphones",
        description: "Noise-cancelling wireless headphones with premium sound quality",
        price: 199.99,
        stock: 25,
        category: "Electronics",
        imageUrl: "https://example.com/headphones.jpg"
    },
    {
        name: "Smart Watch",
        description: "Fitness tracker with heart rate monitor and GPS",
        price: 299.99,
        stock: 30,
        category: "Electronics",
        imageUrl: "https://example.com/watch.jpg"
    },
    {
        name: "Running Shoes",
        description: "Lightweight running shoes with superior cushioning",
        price: 89.99,
        stock: 50,
        category: "Sports",
        imageUrl: "https://example.com/shoes.jpg"
    },
    {
        name: "Laptop",
        description: "High-performance laptop for work and gaming",
        price: 1299.99,
        stock: 15,
        category: "Electronics",
        imageUrl: "https://example.com/laptop.jpg"
    },
    {
        name: "Backpack",
        description: "Water-resistant backpack with laptop compartment",
        price: 49.99,
        stock: 100,
        category: "Accessories",
        imageUrl: "https://example.com/backpack.jpg"
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to database');

        // Clear existing products
        await Product.deleteMany();
        console.log('Cleared existing products');

        // Add sample products
        await Product.insertMany(sampleProducts);
        console.log('Added sample products');

        console.log('✅ Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();