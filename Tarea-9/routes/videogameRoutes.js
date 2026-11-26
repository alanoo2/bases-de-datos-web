const express = require('express')
const router = express.Router()
const videogameController = require('../controllers/videogameController')

router.get('/id/:id', videogameController.getVideogame)
router.get('/new', videogameController.getNew)
router.post('/create', videogameController.createVideogame)

module.exports = router