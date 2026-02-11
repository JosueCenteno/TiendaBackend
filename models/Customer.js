const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  nombre: String,
  telefono: String,
  email: String,
  direccion: String
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);
