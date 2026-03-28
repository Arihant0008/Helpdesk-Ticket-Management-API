const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken');

/**
 * -POST /api/v1/auth/register
 * -Register a new user
 * -Public
 */
async function userRegesteration(req, res) {
    const { name, email, password, role } = req.body;

    const ifUserExist = await userModel.findOne({
        email,
    });
    if (ifUserExist) {
        return res.status(422).json({
            message: 'User already exist',
            status: 'failed',   
        });
    }

    const user = await userModel.create({
        name,
        email,
        password,
        role,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    res.cookie('token', token,{
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge : 30*24*60*60*1000, // 30 days
    }

    )

    res.status(201).json({
       user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role : user.role
    }, token
});
}

async function userLogin(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({
        email,
    }).select('+password');

    if (!user) {
        return res.status(401).json({
            message: 'Invalid credentials',
        });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
        return res.status(401).json({
            message: 'Invalid credentials',
            status: 'failed',
        });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(200).json({
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token
    });
}

module.exports = {
    userRegesteration,
    userLogin
}

