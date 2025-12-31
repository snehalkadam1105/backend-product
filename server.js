const express = require('express')
const cors = require('cors')
const connectDB = require('./utils/connection')

const authRoute = require('./routes/authRoute')
const productRoute = require('./routes/productRoute')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth', authRoute)
app.use('/product', productRoute)

connectDB()

app.listen(8085, () => console.log('Server running on http://localhost:8085'))
