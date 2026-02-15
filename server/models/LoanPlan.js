const mongoose = require('mongoose');

const loanPlanSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    icon: {
        type: String, // Emoji or icon name
        required: false,
        default: '💰'
    },
    desc: {
        type: String,
        required: true
    },
    details: [{
        type: String
    }],
    interestRate: {
        type: Number, // Percentage
        required: false
    },
    maxAmount: {
        type: Number,
        required: false
    },
    tenure: {
        type: String,
        required: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('LoanPlan', loanPlanSchema);
