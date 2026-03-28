const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

/*
    * -POST /api/v1/auth/register
    * -Register a new user
    * -Public
*/

router.post('/register', authController.userRegesteration);
// router.get('/admin-data', protect, authorize('admin'), adminController.getData);
router.post('/login', authController.userLogin);

module.exports = router;