const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const authRouter = require('./routes/auth.router');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(`mongodb+srv://${process.env.DB_USER_NAME}:${process.env.DB_PASSWORD}@cluster0.fx4hbyq.mongodb.net/auth?appName=Cluster0`).then(() => {
    console.log('Database connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use('/api/auth', authRouter);



module.exports = app;