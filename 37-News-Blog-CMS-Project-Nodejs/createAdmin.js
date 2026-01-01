const mongoose = require('mongoose');
const User = require('./models/User'); // path adjust if needed

mongoose.connect('mongodb://127.0.0.1:27017/news-cms-blog')
  .then(async () => {
    console.log('MongoDB connected');

    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) {
      console.log('Admin already exists');
      process.exit();
    }

    const admin = new User({
      fullname: 'Admin',
      username: 'admin',
      password: 'admin123', // 👈 plain text (auto-hashed)
      role: 'admin'
    });

    await admin.save();
    console.log('Admin user created successfully');

    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
