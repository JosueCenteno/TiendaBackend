const router = require('express').Router();
const Purchase = require('../models/Purchase');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, async (_, res) => {
  const data = await Purchase.find()
    .populate('proveedor_id')
    .populate('productos.producto_id');
  res.json(data);
});

router.post('/', auth, async (req, res) => {
  const data = await Purchase.create(req.body);
  res.json(data);
});

module.exports = router;
