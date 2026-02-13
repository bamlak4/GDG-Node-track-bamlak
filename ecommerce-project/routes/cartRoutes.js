const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    updateCart,
    removeFromCart
} = require('../controllers/cartController');

router.route('/')
    .get(getCart)
    .post(addToCart)
    .put(updateCart);

router.route('/:productId')
    .delete(removeFromCart);

module.exports = router;