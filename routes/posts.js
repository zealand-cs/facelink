const express = require('express');
const router = express.Router();
const { createPost, likePost, deletePost } = require('../controllers/postController');
const { getTopLikedPosts, getTopUsers } = require('../controllers/postController');

// POST -- /users/:id/posts
router.post('/users/:id/posts', createPost);

// POST -- /posts/:post_id/like
router.post('/posts/:post_id/like', likePost);


// DELETE -- /posts/:post_id
router.delete('/posts/:post_id', deletePost);


// GET -- /posts/top-liked
router.get('/posts/top-liked', getTopLikedPosts);

// GET -- /posts/top-users
router.get('/posts/top-users', getTopUsers);


module.exports = router;