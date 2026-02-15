
const express = require('express');
const router = express.Router();
const {
    applyLoan,
    getMyLoans,
    getLoans,
    getLoanById,
    updateLoanStatus,
    getLoanPlans
} = require('../controllers/loanController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/plans').get(getLoanPlans);
router.route('/apply').post(protect, upload.array('documents', 3), applyLoan);
router.route('/myloans').get(protect, getMyLoans);
router.route('/').get(protect, admin, getLoans);
router.route('/:id').get(protect, getLoanById);
router.route('/:id/status').put(protect, admin, updateLoanStatus);

module.exports = router;
