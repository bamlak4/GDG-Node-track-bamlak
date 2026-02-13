const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/product');

// @desc    Create order from cart
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
    try {
        const { customerInfo } = req.body;

        // Get current cart with populated products
        const cart = await Cart.findOne({ userId: 'anonymous' }).populate('items.productId');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }

        // Prepare order items and validate stock
        const orderItems = [];
        let totalAmount = 0;
        
        for (const cartItem of cart.items) {
            const product = cartItem.productId;
            
            if (product.stock < cartItem.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}`
                });
            }

            const subtotal = product.price * cartItem.quantity;
            totalAmount += subtotal;

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: cartItem.quantity,
                subtotal: subtotal
            });

            // Update product stock
            await Product.findByIdAndUpdate(
                product._id,
                { $inc: { stock: -cartItem.quantity } }
            );
        }

        // Create order
        const order = await Order.create({
            items: orderItems,
            totalAmount,
            customerInfo,
            orderDate: Date.now()
        });

        // Clear cart
        cart.items = [];
        cart.updatedAt = Date.now();
        await cart.save();

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: order
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all orders
// @route   GET /api/orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ orderDate: -1 });
        
        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single order
// @route   GET /api/orders/:id
exports.getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};