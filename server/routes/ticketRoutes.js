const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Create a new support ticket
// @route   POST /api/tickets
// @access  Private
const createTicket = async (req, res) => {
    try {
        const { subject, message } = req.body;
        const ticket = await Ticket.create({
            user: req.user._id,
            subject,
            message
        });
        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all tickets (Admin)
// @route   GET /api/tickets
// @access  Private/Admin
const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({}).populate('user', 'name email');
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

router.route('/')
    .post(protect, createTicket)
    .get(protect, admin, getTickets);

module.exports = router;
