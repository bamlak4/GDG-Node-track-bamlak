const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Create order from cart
const createOrder = async (req, res) => {
    try {
        console.log('Creating order with data:', req.body);
        
        const { customerInfo } = req.body;
        
        // Validate customer info
        if (!customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.address || !customerInfo.phone) {
            return res.status(400).json({
                success: false,
                error: 'Please provide complete customer information: name, email, address, phone'
            });
        }
        
        // Get current cart
        let cart = await Cart.findOne({ userId: 'anonymous' });
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Cart is empty'
            });
        }
        
        // Check stock availability
        for (const item of cart.items) {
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
                    error: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
                });
            }
        }
        
        // Reduce stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: -item.quantity } }
            );
        }
        
        // Create order items (calculate subtotal manually)
        const orderItems = [];
        let total = 0;
        
        for (const item of cart.items) {
            const product = await Product.findById(item.productId);
            const subtotal = item.price * item.quantity;
            total += subtotal;
            
            orderItems.push({
                productId: item.productId,
                name: product.name,
                quantity: item.quantity,
                price: item.price,
                subtotal: subtotal
            });
        }
        
        // Create order
        const order = new Order({
            items: orderItems,
            total: total,
            customerInfo,
            status: 'pending'
        });
        
        const createdOrder = await order.save();
        
        // Clear cart
        cart.items = [];
        cart.total = 0;
        await cart.save();
        
        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: createdOrder
        });
        
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Get all orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

// Get single order
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }
        
        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error'
        });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById
};