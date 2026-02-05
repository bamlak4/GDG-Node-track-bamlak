const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    price: Number,  // Make optional
    name: String    // Make optional
});

const cartSchema = new mongoose.Schema({
    items: [cartItemSchema],
    userId: {
        type: String,
        default: 'anonymous'
    },
    total: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Cart = mongoose.model('Cart', cartSchema);
module.exports = Cart;