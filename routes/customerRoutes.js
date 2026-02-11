const router = require('express').Router();
const Customer = require('../models/Customer');
const auth = require('../middlewares/authMiddleware');

// Obtener todos los clientes
router.get('/', auth, async (_, res) => {
  const customers = await Customer.find();
  res.json(customers);
});

// Crear cliente
router.post('/', auth, async (req, res) => {
  const customer = await Customer.create(req.body);
  res.json(customer);
});

// Actualizar cliente
router.put('/:id', auth, async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(customer);
});

// Eliminar cliente
router.delete('/:id', auth, async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Cliente eliminado' });
});

module.exports = router;
