const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  cliente_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  productos: [
    {
      producto_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      cantidad: Number,
      precio: Number
    }
  ],
  total: Number,
  fecha: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Sale', SaleSchema);
