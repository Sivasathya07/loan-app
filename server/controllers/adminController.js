
const User = require('../models/User');
const LoanConfig = require('../models/LoanConfig');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Block/Unblock user
// @route   PUT /api/admin/users/:id/block
// @access  Private/Admin
exports.toggleBlockUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.isBlocked = !user.isBlocked;
            await user.save();
            res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}`, isBlocked: user.isBlocked });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get Loan Rules
// @route   GET /api/admin/config
// @access  Private/Admin or Public (if needed)
exports.getLoanConfig = async (req, res) => {
    try {
        // Find existing config or create default
        let config = await LoanConfig.findOne();
        if (!config) {
            config = await LoanConfig.create({});
        }
        res.json(config);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update Loan Rules
// @route   PUT /api/admin/config
// @access  Private/Admin
exports.updateLoanConfig = async (req, res) => {
    try {
        const { interestRate, maxLoanAmount } = req.body;
        let config = await LoanConfig.findOne();

        if (!config) {
            config = new LoanConfig();
        }

        config.interestRate = interestRate;
        config.maxLoanAmount = maxLoanAmount;
        config.updatedBy = req.user._id;
        config.updatedAt = Date.now();

        await config.save();
        res.json(config);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const LoanPlan = require('../models/LoanPlan');

// @desc    Create a new Loan Plan
// @route   POST /api/admin/plans
// @access  Private/Admin
exports.createLoanPlan = async (req, res) => {
    try {
        const plan = new LoanPlan(req.body);
        const createdPlan = await plan.save();
        res.status(201).json(createdPlan);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a Loan Plan
// @route   PUT /api/admin/plans/:id
// @access  Private/Admin
exports.updateLoanPlan = async (req, res) => {
    try {
        const plan = await LoanPlan.findById(req.params.id);

        if (plan) {
            plan.title = req.body.title || plan.title;
            plan.icon = req.body.icon || plan.icon;
            plan.desc = req.body.desc || plan.desc;
            plan.details = req.body.details || plan.details;

            const updatedPlan = await plan.save();
            res.json(updatedPlan);
        } else {
            res.status(404).json({ message: 'Plan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a Loan Plan
// @route   DELETE /api/admin/plans/:id
// @access  Private/Admin
exports.deleteLoanPlan = async (req, res) => {
    try {
        const plan = await LoanPlan.findById(req.params.id);

        if (plan) {
            await plan.deleteOne();
            res.json({ message: 'Plan removed' });
        } else {
            res.status(404).json({ message: 'Plan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
