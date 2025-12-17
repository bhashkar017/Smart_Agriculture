const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mern240_fertilizer_mis')
    .then(() => console.log('MongoDB Connected for seeding'))
    .catch(err => {
        console.error(err);
        process.exit(1);
    });

const seedUsers = async () => {
    try {
        await User.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const officerPassword = await bcrypt.hash('officer123', salt); // Default password
        const farmerPassword = await bcrypt.hash('farmer123', salt);

        const users = [
            {
                name: 'Rajesh Officer',
                email: 'officer@gov.in',
                password: 'officer123', // Will be hashed by model pre-save hook effectively if I used create, but insertMany might bypass middleware? 
                // Wait, insertMany DOES NOT trigger pre('save') middleware in Mongoose!
                // So I either need to use create() loop, or hash manually.
                // I will use create() loop to be safe and use my model logic if possible, or just hash here.
                // Actually, let's use the hashed password variable if I do insertMany. But strict model usage:
                role: 'officer',
                location: 'District HQ'
            },
            {
                name: 'Ramesh Farmer',
                email: 'farmer@kisan.com',
                password: 'farmer123',
                role: 'farmer',
                location: 'Village A'
            }
        ];

        // Using loop to trigger middleware
        for (const u of users) {
            const user = new User(u);
            // Password is plain text here, model pre-save will hash it.
            await user.save();
        }

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedUsers();
