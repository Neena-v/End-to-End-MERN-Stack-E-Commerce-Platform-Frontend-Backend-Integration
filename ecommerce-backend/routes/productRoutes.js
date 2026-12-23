const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();
const { getProducts,getProductById, createProduct, deleteProduct, updateProduct} = require('../controllers/productController');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, admin, createProduct);
router.delete('/:id', protect, admin, deleteProduct);
router.put('/:id', protect, admin, updateProduct);
module.exports = router;