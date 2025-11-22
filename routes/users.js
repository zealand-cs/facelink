const express = require('express');
const router = express.Router();
const { createUser } = require('../controllers/userController');
const { getPostsByUser } = require('../controllers/postController');

// POST -- /users
router.post('/', createUser);

// GET -- /users/:id/posts
router.get('/:id/posts', getPostsByUser);


module.exports = router;