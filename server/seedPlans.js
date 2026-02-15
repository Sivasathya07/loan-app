
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const LoanPlan = require('./models/LoanPlan');

dotenv.config();
connectDB();

const plans = [
    {
        title: "Personal Loan",
        icon: "FaUser",
        desc: "Funds for your personal needs - travel, wedding, or medical emergencies.",
        details: ["Up to 50,000", "12-60 months tenure", "Interest from 10.5%"]
    },
    {
        title: "Home Loan",
        icon: "FaHome",
        desc: "Buy your dream home with our affordable housing loans.",
        details: ["Up to 2,000,000", "Up to 30 years tenure", "Interest from 8.5%"]
    },
    {
        title: "Education Loan",
        icon: "FaGraduationCap",
        desc: "Invest in your future. Cover tuition fees and living expenses.",
        details: ["Up to 100,000", "Moratorium period available", "Interest from 9%"]
    },
    {
        title: "Business Loan",
        icon: "FaBriefcase",
        desc: "Expand your business operations or start a new venture.",
        details: ["Up to 500,000", "Flexible repayment", "Interest from 11%"]
    },
    {
        title: "Car Loan",
        icon: "FaCar",
        desc: "Drive home your dream car with flexible financing options.",
        details: ["Up to 100% on-road funding", "Top up loans available", "Interest from 9.5%"]
    },
    {
        title: "Wedding Loan",
        icon: "FaRing",
        desc: "Make your big day special without financial stress.",
        details: ["Loans up to 40,000", "Quick disbursal", "No collateral required"]
    },
    {
        title: "Travel Loan",
        icon: "FaPlane",
        desc: "Explore the world now and pay later with easy EMIs.",
        details: ["Cover flights & hotels", "6-24 months tenure", "Minimal documentation"]
    },
    {
        title: "Medical Loan",
        icon: "FaHeartbeat",
        desc: "Emergency funds for medical treatments and surgeries.",
        details: ["Instant approval", "Direct to hospital payment", "Flexible tenure"]
    },
    {
        title: "Debt Consolidation",
        icon: "FaCreditCard",
        desc: "Combine multiple debts into one simple monthly payment.",
        details: ["Lower overall interest", "One monthly payment", "Improve credit score"]
    },
    {
        title: "Gold Loan",
        icon: "FaCoins",
        desc: "Get instant cash against your gold ornaments.",
        details: ["Low interest rates", "High value per gram", "Secure storage"]
    }
];

const seedPlans = async () => {
    try {
        console.log('Clearing existing plans...');
        await LoanPlan.deleteMany();

        console.log('Seeding new plans...');
        await LoanPlan.insertMany(plans);

        console.log('Plans Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedPlans();
