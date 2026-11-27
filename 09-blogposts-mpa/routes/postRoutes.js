const express = require('express')
const router = express.Router()
const postController = require('../controllers/postController')
const authController = require('../controllers/authControllers')

router.get('/id/:id', postController.getPost)
router.get('/new', authController.protect, postController.getNew)
router.post('/create', authController.protect, postController.createPost)

module.exports = router