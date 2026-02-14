const router = require('express').Router();
const Payment = require('../models/Payment');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, async (_, res) => {
    res.json(await Payment.find().populate('venta_id'));
});

router.post('/', auth, async (req, res) => {
    res.json(await Payment.create(req.body));
});

module.exports = router;


