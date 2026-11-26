const { registerUser, login, getAllUser, getUser } = require('../controllers/userController')

const route = require('express').Router()

route.get('/' , getAllUser)

route.get('/:id' , getUser)

route.post('/signup' , registerUser)

route.post('/login' , login)

module.exports = route