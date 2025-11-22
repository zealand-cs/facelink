const User = require('../models/user');

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'name og email er påkrævet' });
    }

    const newUser = await User.create({ name, email });

    res.status(201).json(newUser);

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Email allerede i brug' });
    }

    res.status(500).json({ error: 'Serverfejl', details: err.message });
  }
};