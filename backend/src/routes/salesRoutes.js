const express = require('express');
const router = express.Router();
const salesController = require('../controllers/salesController');

router.get('/', salesController.getSales);
router.get('/filters', salesController.getFilterOptions);
router.get('/health', salesController.getHealth);

module.exports = router;
