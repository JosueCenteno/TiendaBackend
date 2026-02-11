const router = require('express').Router();
const Category = require('../models/Category');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, async (_, res) => {
  const data = await Category.find();
  res.json(data);
});

router.post('/', auth, async (req, res) => {
  const data = await Category.create(req.body);
  res.json(data);
});

router.put('/:id', auth, async (req, res) => {
  const data = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

router.delete('/:id', auth, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Categoría eliminada' });
});

module.exports = router;
