const Cart = require('../models/cart');
const Product = require('../models/product');

// @desc    Get cart
// @route   GET /api/cart
exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: 'anonymous' }).populate('items.productId');

        if (!cart) {
            cart = await Cart.create({ userId: 'anonymous', items: [] });
        }

        res.status(200).json({
            success: true,
            data: cart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        // Validate product exists and has stock
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                message: `Insufficient stock. Only ${product.stock} items available`
            });
        }

        // Find or create cart
        let cart = await Cart.findOne({ userId: 'anonymous' });
        if (!cart) {
            cart = await Cart.create({ userId: 'anonymous', items: [] });
        }

        // Check if item already in cart
        const existingItem = cart.items.find(item => 
            item.productId.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({ productId, quantity });
        }

        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate('items.productId');

        res.status(200).json({
            success: true,
            message: 'Item added to cart',
            data: populatedCart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update cart item
// @route   PUT /api/cart
exports.updateCart = async (req, res) => {
    try {
        const { items } = req.body;

        let cart = await Cart.findOne({ userId: 'anonymous' });
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        // Validate all items
        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product ${item.productId} not found`
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}`
                });
            }
        }

        // Update cart
        cart.items = items;
        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate('items.productId');

        res.status(200).json({
            success: true,
            message: 'Cart updated',
            data: populatedCart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
exports.removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;

        let cart = await Cart.findOne({ userId: 'anonymous' });
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        // Remove item
        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );

        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate('items.productId');

        res.status(200).json({
            success: true,
            message: 'Item removed from cart',
            data: populatedCart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};