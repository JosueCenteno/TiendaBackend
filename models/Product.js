const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  stock: Number
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
