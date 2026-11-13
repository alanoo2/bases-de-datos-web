const express = require('express')
const router = express.Router()
const postController = require('../controllers/postController')

router.get('/id/:id', postController.getPost)
router.get('/new', postController.getNew)
router.post('/create', postController.createPost)

module.exports = router