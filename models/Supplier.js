const mongoose = require('mongoose');

const SupplierSchema = new mongoose.Schema({
  nombre: String,
  telefono: String,
  email: String
}, { timestamps: true });

module.exports = mongoose.model('Supplier', SupplierSchema);
