const mongoose = require('mongoose');

const PurchaseSchema = new mongoose.Schema({
  proveedor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  productos: [
    {
      producto_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      cantidad: Number,
      precio: Number
    }
  ],
  fecha: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Purchase', PurchaseSchema);
