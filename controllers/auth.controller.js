const User = require('../models/user.model');
const registration = async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User({
        email,
        password
    });
    user.save();

    console.log(user);

    res.status(201).send({
        message: 'User registered successfully',
        data: user
    })

};
const profile = (req, res, next) => {
    res.status(200).send({
        message: 'User profile',
        data: {
            username: 'jahangir raj',
            email: 'jahangir.raj@yahoo.com'
        }
    })
};
const login = (req, res, next) => {
    const { email, password } = req.body;

    console.log({ email, password });

    res.status(200).send({
        message: 'User login successful',
        data: req.body
    })
};
const logout = (req, res, next) => {
    const { username, password } = req.body;

    console.log({ username, password });

    res.status(200).send({
        message: 'User logged out successfully',
        data: req.body
    });

};



module.exports = { registration, login, logout, profile };





