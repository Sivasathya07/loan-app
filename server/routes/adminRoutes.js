
const express = require('express');
const router = express.Router();
const { getAllUsers, toggleBlockUser, getLoanConfig, updateLoanConfig, createLoanPlan, updateLoanPlan, deleteLoanPlan } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getAllUsers);
router.put('/users/:id/block', protect, admin, toggleBlockUser);
router.get('/config', protect, getLoanConfig);
router.put('/config', protect, admin, updateLoanConfig);

router.post('/plans', protect, admin, createLoanPlan);
router.put('/plans/:id', protect, admin, updateLoanPlan);
router.delete('/plans/:id', protect, admin, deleteLoanPlan);

module.exports = router;
