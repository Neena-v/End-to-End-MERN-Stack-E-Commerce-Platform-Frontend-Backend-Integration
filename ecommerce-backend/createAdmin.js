const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = 'neenakrishnanbc@gmail.com';
    const password = 'neenu@123';

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Admin role updated');
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({
        name: 'Admin',
        email,
        password: hashedPassword,
        role: 'admin'
      });

      console.log('Admin account created');
    }

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();