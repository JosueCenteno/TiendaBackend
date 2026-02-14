const router = require('express').Router();
const Supplier = require('../models/Supplier');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, async (_, res) => {
  res.json(await Supplier.find());
});

router.post('/', auth, async (req, res) => {
  res.json(await Supplier.create(req.body));
});

router.put('/:id', auth, async (req, res) => {
  res.json(await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete('/:id', auth, async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Proveedor eliminado' });
});

module.exports = router;

