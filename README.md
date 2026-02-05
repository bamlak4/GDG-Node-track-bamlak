# 🛒 E-commerce Backend API

A complete Node.js/Express/MongoDB backend API for an e-commerce platform. Built as a mini-project with MongoDB Atlas integration, RESTful endpoints, and full CRUD operations.

## 🎯 Features

- **Product Management**: Full CRUD operations with filtering
- **Shopping Cart**: Add, update, remove items with real-time stock validation
- **Order Processing**: Create orders from cart with automatic stock deduction
- **MongoDB Atlas**: Cloud database with persistent storage
- **RESTful API**: Proper HTTP methods and status codes
- **Input Validation**: Comprehensive validation for all inputs
- **Error Handling**: Meaningful error messages with proper HTTP codes

## 📋 Requirements Met

| Requirement | Status | Details |
|-------------|--------|---------|
| MongoDB Atlas Integration | ✅ Complete | Connected to cloud database |
| All 12 Required Endpoints | ✅ 12/12 Implemented | Products (5), Cart (4), Orders (3) |
| MVC Folder Structure | ✅ Proper Structure | Models, Controllers, Routes separation |
| Input Validation | ✅ Comprehensive | Price, stock, required fields validation |
| Error Handling | ✅ Complete | HTTP 400, 404, 500 with meaningful messages |
| Postman Testing | ✅ Collection Provided | Full test suite included |

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Postman (for testing)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ecommerce-backend.git
cd ecommerce-backend