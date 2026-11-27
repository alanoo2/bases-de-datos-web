var express = require('express');
var router = express.Router();
const userController = require('../controllers/userController')
const authController = require('../controllers/authControllers')

/* GET users listing. */
router.get('/new', userController.getRegister)
router.get('/login', userController.getLogin)

router.post('/signin', authController.signin)
router.post('/signup', authController.signup)

router.get('/logout', authController.logout)

module.exports = router;