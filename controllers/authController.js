const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const SECRET = 'secret123'

exports.register = async (req, res) => {
  const { name, email, password } = req.body

  const existingUser = await User.findOne({ email })
  if (existingUser) return res.status(400).json({ message: 'User already exists' })

  const hashedPassword = await bcrypt.hash(password, 10)
  await User.create({ name, email, password: hashedPassword })

  res.status(201).json({ message: 'Registered successfully' })
}

exports.login = async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user) return res.status(400).json({ message: 'Invalid credentials' })

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })

  const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: '1d' })
  res.json({ token })
}

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: 'User deleted' })
}
