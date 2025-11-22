const express = require('express');
const connectDB = require('./config/db');
const usersRouter = require('./routes/users');
const postsRouter = require('./routes/posts');
const mongoose = require("mongoose");

const app = express();


app.use(express.json());


app.use('/users', usersRouter);
app.use('/', postsRouter);


mongoose.connect("mongodb://localhost:27017/facelink")


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
