const { getMessage } = require('../controllers/messageController')

const route = require('express').Router()

route.get('/:id/:contactId' , getMessage)

module.exports = route
