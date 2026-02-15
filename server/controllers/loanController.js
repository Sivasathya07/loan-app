
const Loan = require('../models/Loan');

// @desc    Apply for a loan
// @route   POST /api/loans/apply
// @access  Private
exports.applyLoan = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            address,
            employmentStatus,
            annualIncome,
            loanAmount,
            loanTenure,
            loanPurpose
        } = req.body;

        // Simple eligibility check (can be expanded)
        if (loanAmount > annualIncome * 5) {
            return res.status(400).json({ message: 'Loan amount exceeds eligibility limit (5x income)' });
        }

        const documents = req.files ? req.files.map(file => file.path) : [];

        const loan = new Loan({
            user: req.user._id,
            fullName,
            email,
            phone,
            address,
            employmentStatus,
            annualIncome,
            loanAmount,
            loanTenure,
            loanPurpose,
            documents
        });

        const createdLoan = await loan.save();
        res.status(201).json(createdLoan);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get logged in user loans
// @route   GET /api/loans/myloans
// @access  Private
exports.getMyLoans = async (req, res) => {
    try {
        const loans = await Loan.find({ user: req.user._id });
        res.json(loans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all loans (Admin)
// @route   GET /api/loans
// @access  Private/Admin
exports.getLoans = async (req, res) => {
    try {
        const loans = await Loan.find({}).populate('user', 'name email');
        res.json(loans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get loan by ID
// @route   GET /api/loans/:id
// @access  Private
exports.getLoanById = async (req, res) => {
    try {
        const loan = await Loan.findById(req.params.id).populate('user', 'name email');

        if (loan) {
            // Check if user is owner or admin
            if (loan.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'Not authorized' });
            }
            res.json(loan);
        } else {
            res.status(404).json({ message: 'Loan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update loan status (Admin)
// @route   PUT /api/loans/:id/status
// @access  Private/Admin
exports.updateLoanStatus = async (req, res) => {
    try {
        const { status, adminRemarks } = req.body;
        const loan = await Loan.findById(req.params.id);

        if (loan) {
            loan.status = status || loan.status;
            loan.adminRemarks = adminRemarks || loan.adminRemarks;

            const updatedLoan = await loan.save();
            res.json(updatedLoan);
        } else {
            res.status(404).json({ message: 'Loan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const LoanPlan = require('../models/LoanPlan');

// @desc    Get all loan plans (Public)
// @route   GET /api/loans/plans
// @access  Public
exports.getLoanPlans = async (req, res) => {
    try {
        const plans = await LoanPlan.find({});
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
