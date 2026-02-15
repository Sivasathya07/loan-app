
const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    employmentStatus: { type: String, required: true, enum: ['Salaried', 'Self-Employed', 'Unemployed', 'Student'] },
    annualIncome: { type: Number, required: true },
    loanAmount: { type: Number, required: true },
    loanTenure: { type: Number, required: true }, // in months
    loanPurpose: { type: String, required: true },
    status: {
        type: String,
        enum: ['Submitted', 'Under Review', 'Approved', 'Rejected'],
        default: 'Submitted',
    },
    documents: [{
        type: String // paths to uploaded files
    }],
    adminRemarks: { type: String },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Loan', loanSchema);
