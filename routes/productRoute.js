const express = require('express')
const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct
} = require('../controllers/productController')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/add', authMiddleware, addProduct)
router.get('/', authMiddleware, getProducts)
router.put('/:id', authMiddleware, updateProduct)
router.delete('/:id', authMiddleware, deleteProduct)

module.exports = router
