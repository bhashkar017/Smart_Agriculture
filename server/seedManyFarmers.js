const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Land = require('./models/Land');
const Application = require('./models/Application');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mern240_fertilizer_mis')
    .then(async () => {
        console.log('MongoDB Connected');

        // Fake Data Arrays
        const farmerNames = ['Suresh Kumar', 'Anita Devi', 'Rahul Singh', 'Priya Yadav', 'Vikram Patel'];
        const locations = ['North Village', 'South Hamlet', 'East District', 'West Fields', 'North Village']; // Showing some overlap

        console.log('Seeding 5 Extra Farmers...');

        for (let i = 0; i < farmerNames.length; i++) {
            const email = `farmer${i + 1}@kisan.com`;

            // 1. Create User if not exists
            let user = await User.findOne({ email });
            if (!user) {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash('password123', salt);

                user = await User.create({
                    name: farmerNames[i],
                    email: email,
                    password: hashedPassword, // Storing hash manually since we might bypass pre-save if we used insertMany
                    role: 'farmer',
                    location: locations[i]
                });
                console.log(`Created: ${user.name}`);
            }

            // 2. Add a Land Parcel for them
            await Land.create({
                farmer: user._id,
                locationName: `${user.name}'s Field`,
                areaSize: Math.floor(Math.random() * 10) + 2, // Random 2-12 acres
                soilType: ['Black', 'Red', 'Alluvial', 'Clay'][Math.floor(Math.random() * 4)],
                waterAvailability: 'Moderate',
                coordinates: {
                    lat: 20.5 + (Math.random() * 0.1), // Random nearby lat
                    lng: 78.9 + (Math.random() * 0.1)  // Random nearby lng
                }
            });

            // 3. Add a Housing Application (Randomly)
            if (Math.random() > 0.5) {
                await Application.create({
                    farmer: user._id,
                    aadhaarNumber: `1234-5678-${1000 + i}`,
                    annualIncome: Math.floor(Math.random() * 50000) + 20000,
                    currentHousingStatus: 'Kutcha',
                    description: 'Requesting financial aid for creating a Pucca house.',
                    status: 'Pending'
                });
            }
        }

        console.log('Seeding Complete! You can login with farmer1@kisan.com / password123 etc.');
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
