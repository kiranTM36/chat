const { registerUser, login, getAllUser, getUser } = require('../controllers/userController')
const authorize = require('../middleware/authorize')

const route = require('express').Router()

route.get('/all/:id' , getAllUser)

route.get('/:id' , getUser)

route.post('/token' , authorize)

route.post('/signup' , registerUser)

route.post('/login' , login)

module.exports = route