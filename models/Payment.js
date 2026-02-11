const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  venta_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Sale' },
  metodo_pago: String,
  monto: Number,
  fecha: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Payment', PaymentSchema);
