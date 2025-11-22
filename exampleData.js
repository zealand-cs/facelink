const mongoose = require('mongoose');
const User = require('./models/user');
const Post = require('./models/post');

async function seed() {
  try {
    
    await mongoose.connect('mongodb://127.0.0.1:27017/facelink');
    console.log('MongoDB connected');

    // Clearing DB
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Database cleared');

    // Create Users
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john.doe@example.com'
    });

    const user2 = await User.create({
      name: 'Jane Doe',
      email: 'jane.doe@example.com'
    });

    console.log('Users created:');
    console.log('John ID:', user1._id.toString());
    console.log('Jane ID:', user2._id.toString());

    // Create posts
    const post1 = await Post.create({
      user_id: user1._id,
      text: 'Hello world!',
      timestamp: new Date(),
      likes: 0
    });

    const post2 = await Post.create({
      user_id: user1._id,
      text: 'Another post from John',
      timestamp: new Date(),
      likes: 0
    });

    const post3 = await Post.create({
      user_id: user2._id,
      text: "Jane's first post",
      timestamp: new Date(),
      likes: 0
    });

    // Add postids
    user1.posts.push(post1._id, post2._id);
    user2.posts.push(post3._id);
    await user1.save();
    await user2.save();

    console.log('Posts created and linked to users');
    console.log('Seed complete!');

    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
