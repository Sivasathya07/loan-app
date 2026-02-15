
const mongoose = require('mongoose');

const loanConfigSchema = new mongoose.Schema({
    interestRate: {
        type: Number,
        default: 12, // Default 12%
        required: true
    },
    maxLoanAmount: {
        type: Number,
        default: 50000,
        required: true
    },
    minCreditScore: {
        type: Number,
        default: 600
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('LoanConfig', loanConfigSchema);
