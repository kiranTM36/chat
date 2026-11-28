require('dotenv').config()

const { PrismaMariaDb } = require('@prisma/adapter-mariadb')
const { PrismaClient } = require('../generated/prisma')

const adapter = new PrismaMariaDb({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '', // Your MySQL password
    database: 'chat',
    connectionLimit: 5
})

const prisma = new PrismaClient({ adapter })

module.exports = prisma