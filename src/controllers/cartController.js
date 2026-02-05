const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get current cart
// @route   GET /api/cart
// @access  Public
const getCart = async (req, res) => {
    try {
        // For simplicity, we'll use a single cart (no authentication)
        // In real app, you'd get cart by user ID
        let cart = await Cart.findOne({ userId: 'anonymous' });
        
        if (!cart) {
            cart = await Cart.create({ userId: 'anonymous', items: [] });
        }
        
        // Populate product details
        await cart.populate('items.productId', 'name description imageUrl');
        
        res.json({
            success: true,
            data: cart
        });
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Public
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body || {};
        
        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                error: 'Please provide productId and quantity'
            });
        }
        
        if (quantity < 1) {
            return res.status(400).json({
                success: false,
                error: 'Quantity must be at least 1'
            });
        }
        
        // Check if product exists and has enough stock
        const product = await Product.findById(productId);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }
        
        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                error: `Not enough stock. Available: ${product.stock}`
            });
        }
        
        // Get or create cart
        let cart = await Cart.findOne({ userId: 'anonymous' });
        
        if (!cart) {
            cart = await Cart.create({ userId: 'anonymous', items: [] });
        }
        
        // Check if item already exists in cart
        const existingItemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );
        
        if (existingItemIndex > -1) {
            // Update quantity
            const newQuantity = cart.items[existingItemIndex].quantity + quantity;
            
            // Check stock again with new quantity
            if (product.stock < newQuantity) {
                return res.status(400).json({
                    success: false,
                    error: `Not enough stock for requested quantity. Available: ${product.stock}`
                });
            }
            
            cart.items[existingItemIndex].quantity = newQuantity;
        } else {
            // Add new item
            cart.items.push({
                productId,
                quantity,
                price: product.price,
                name: product.name
            });
        }
        
        // Calculate total before saving
        cart.total = cart.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
        
        await cart.save();
        
        res.json({
            success: true,
            message: 'Item added to cart',
            data: cart
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }
        
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

// @desc    Update cart items
// @route   PUT /api/cart
// @access  Public
const updateCart = async (req, res) => {
    try {
        const { items } = req.body;
        
        if (!Array.isArray(items)) {
            return res.status(400).json({
                success: false,
                error: 'Please provide an array of items'
            });
        }
        
        // Get or create cart first
        let cart = await Cart.findOne({ userId: 'anonymous' });
        
        if (!cart) {
            cart = await Cart.create({ userId: 'anonymous', items: [] });
        }
        
        // Clear existing items and add new ones with proper price/name
        cart.items = [];
        
        // Add each item with product details
        for (const item of items) {
            if (!item.productId || !item.quantity) {
                return res.status(400).json({
                    success: false,
                    error: 'Each item must have productId and quantity'
                });
            }
            
            if (item.quantity < 1) {
                return res.status(400).json({
                    success: false,
                    error: 'Quantity must be at least 1'
                });
            }
            
            // Check product existence and stock
            const product = await Product.findById(item.productId);
            
            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: `Product ${item.productId} not found`
                });
            }
            
            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    error: `Not enough stock for ${product.name}. Available: ${product.stock}`
                });
            }
            
            // Add item with product details
            cart.items.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price,  // Get from product
                name: product.name     // Get from product
            });
        }
        
        // Calculate total
        cart.total = cart.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
        
        await cart.save();
        
        res.json({
            success: true,
            message: 'Cart updated',
            data: cart
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Public
const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;
        
        let cart = await Cart.findOne({ userId: 'anonymous' });
        
        if (!cart) {
            return res.status(404).json({
                success: false,
                error: 'Cart not found'
            });
        }
        
        // Remove item
        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );
        
        // Recalculate total
        cart.total = cart.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
        
        await cart.save();
        
        res.json({
            success: true,
            message: 'Item removed from cart',
            data: cart
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCart,
    removeFromCart
};