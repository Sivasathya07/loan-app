
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const createAdmin = async () => {
    try {
        console.log('--- Starting Admin Creation ---');
        const email = 'admin@example.com';
        const password = 'adminpassword';

        let user = await User.findOne({ email });

        if (user) {
            console.log(`User ${email} found! Updating to Admin...`);
            user.role = 'admin';
            user.password = password; // Resets password
            user.isBlocked = false;
            await user.save();
            console.log('Existing user updated to Admin.');
        } else {
            console.log(`User ${email} not found. Creating new Admin...`);
            user = new User({
                name: 'Admin User',
                email: email,
                password: password,
                role: 'admin',
                isBlocked: false
            });
            await user.save();
            console.log('New Admin user created.');
        }

        console.log('--- Success! ---');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
        process.exit();
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
