const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');


async function protect(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'You are not logged in. Please log in to get access',
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const currentUser = await userModel.findById(decoded.id);

        if (!currentUser) {
            return res.status(401).json({
                message: 'The user belonging to this token does no longer exist',
            });
        }

        req.user = currentUser;
        next();
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid token or session expired',
        });
    }
}

function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'You do not have permission to perform this action',
            });
        }
        next();
    };
}

module.exports = {
    protect,
    authorize,
}