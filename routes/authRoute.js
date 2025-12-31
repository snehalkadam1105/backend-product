const express = require('express')
const { register, login, deleteUser } = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')
const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.delete('/:id', authMiddleware, deleteUser)

module.exports = router
