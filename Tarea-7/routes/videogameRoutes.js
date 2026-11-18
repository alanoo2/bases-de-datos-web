const express = require('express')
const router = express.Router()
const videogameController = require('../controllers/videogameController')

router.get('/id/:id', videogameController.getVideogame)

module.exports = router