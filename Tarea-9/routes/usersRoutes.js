var express = require('express');
var router = express.Router();
const userController = require('../controllers/userController')
const authController = require('../controllers/authController')

/* GET users listing. */
router.get('/register', userController.registerGet)
router.post('/register', authController.registerPost)

router.get('/login', userController.loginGet)
router.post('/login', authController.loginPost)

module.exports = router;
