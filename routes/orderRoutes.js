const express = require('express');
const router = express.Router();
const {
    createOrder,
    getAllOrders,
    getOrder
} = require('../controllers/orderController');

router.route('/')
    .get(getAllOrders)
    .post(createOrder);

router.route('/:id')
    .get(getOrder);

module.exports = router;