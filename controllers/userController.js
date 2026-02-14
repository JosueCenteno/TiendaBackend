const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRAR USUARIO
exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    // Verificar si el usuario ya existe
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ msg: 'El usuario ya existe' });
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(password, 10);

    // Crear usuario
    const user = await User.create({ nombre, email, password: hash, rol });

    // Respuesta con mensaje
    res.status(201).json({
      msg: 'Usuario creado correctamente en MongoDB',
      user
    });

  } catch (error) {
    res.status(500).json({
      msg: 'Error al registrar usuario',
      error: error.message
    });
  }
};

// LOGIN USUARIO
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Usuario no existe' });
    }

    // Comparar contraseña
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ msg: 'Contraseña incorrecta' });
    }

    // Generar token
    const token = jwt.sign(
      { id: user._id, rol: user.rol, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Respuesta final
    res.json({
      msg: 'Login exitoso',
      token
    });

  } catch (error) {
    res.status(500).json({
      msg: 'Error en el login',
      error: error.message
    });
  }
};
