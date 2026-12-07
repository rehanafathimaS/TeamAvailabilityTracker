
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

// Import routes
const teamRoutes = require('./routes/teamRoutes')

// Create Express app FIRST
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// API routes
app.use('/api/team', teamRoutes)

// Home route
app.get('/', (req, res) => {
  res.send('Team Availability Tracker API is running!')
})

const PORT = process.env.PORT || 5000

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
  })
