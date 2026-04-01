const registration = (req, res, next) => {
    const { username, password } = req.body;

    console.log({ username, password });

    // if (!username || !password) {
    //     return res.status(400).send({
    //         message: 'Username and password are required'
    //     });
    // }

    // Here you would typically add code to save the user to a database
    res.status(201).send({
        message: 'User registered successfully',
        data: req.body
    })

};
const login = (req, res, next) => {
    const { username, password } = req.body;

    console.log({ username, password });

    res.status(200).send({
        message: 'User logged in successfully',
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
const profile = (req, res, next) => {
    res.status(200).send({
        message: 'User profile',
        data: {
            username: 'jahangir raj',
            email: 'jahangir.raj@yahoo.com'
        }
    })

};


module.exports = { registration, login, logout, profile };





