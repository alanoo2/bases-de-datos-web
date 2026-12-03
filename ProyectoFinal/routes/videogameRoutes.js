const express = require('express')
const router = express.Router()
const videogameController = require('../controllers/videogameController')
const authController = require('../controllers/authController')

router.get('/id/:id', videogameController.getVideogame)
router.get('/new', authController.protect, videogameController.getNew)
router.post('/create', authController.protect, videogameController.createVideogame)

module.exports = router