const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  nombre: String,
  descripcion: String
}, { timestamps: true });

module.exports = mongoose.model('Category', CategorySchema);
