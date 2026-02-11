const router = require('express').Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, async (_, res) => {
  const data = await Sale.find()
    .populate('cliente_id')
    .populate('productos.producto_id');
  res.json(data);
});

router.post('/', auth, async (req, res) => {
  const sale = await Sale.create(req.body);

  // 🔻 Descontar stock automáticamente
  for (const item of req.body.productos) {
    await Product.findByIdAndUpdate(item.producto_id, {
      $inc: { stock: -item.cantidad }
    });
  }

  res.json(sale);
});

module.exports = router;
