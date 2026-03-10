const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/user');

router.get('/', auth, async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.json({ msg: `Welcome ${user.full_name}`, user });
});

module.exports = router;