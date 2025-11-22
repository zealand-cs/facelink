const Post = require('../models/post');
const User = require('../models/user');

exports.createPost = async (req, res) => {
  try {
    const { id } = req.params;          
    const { text, timestamp } = req.body;

    if (!text) {
      return res.status(400).json({ error: "text er påkrævet" });
    }

    
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: "Bruger ikke fundet" });
    }

    
    const newPost = await Post.create({
      user_id: id,
      text,
      timestamp: timestamp || Date.now()
    });

 
    user.posts.push(newPost._id);
    await user.save();

    res.status(201).json(newPost);

  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const { post_id } = req.params;

    
    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({ error: "Post ikke fundet" });
    }

    
    post.likes += 1;

    
    await post.save();

    res.status(200).json(post);

  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};

exports.getPostsByUser = async (req, res) => {
  try {
    const { id } = req.params;  

    
    const user = await require('../models/user').findById(id);
    if (!user) {
      return res.status(404).json({ error: "Bruger ikke fundet" });
    }

    
    const posts = await require('../models/post').find({ user_id: id }).sort({ timestamp: -1 });

    res.status(200).json(posts);

  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};


exports.deletePost = async (req, res) => {
  try {
    const { post_id } = req.params;

    
    const post = await require('../models/post').findById(post_id);
    if (!post) {
      return res.status(404).json({ error: "Post ikke fundet" });
    }

    
    const user = await require('../models/user').findById(post.user_id);
    if (user) {
      user.posts = user.posts.filter(id => id.toString() !== post_id);
      await user.save();
    }

    
    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};

exports.getTopLikedPosts = async (req, res) => {
  try {
    const topPosts = await Post.aggregate([
      { $sort: { likes: -1 } },
      { $limit: 5 }
    ]);
    res.status(200).json(topPosts);
  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};


exports.getTopUsers = async (req, res) => {
  try {
    const topUsers = await Post.aggregate([
      { $group: { _id: "$user_id", totalPosts: { $sum: 1 } } },
      { $sort: { totalPosts: -1 } },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      { $project: { _id: 0, userId: "$_id", name: "$user.name", email: "$user.email", totalPosts: 1 } }
    ]);
    res.status(200).json(topUsers);
  } catch (err) {
    res.status(500).json({ error: "Serverfejl", details: err.message });
  }
};