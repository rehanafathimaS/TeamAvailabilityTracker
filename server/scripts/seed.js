
const mongoose = require('mongoose')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const TeamMember = require('../models/TeamMember')

const seedFile = path.join(
  __dirname,
  '../../client/public/team-availability-seed.json'
)

const teamData = JSON.parse(
  fs.readFileSync(seedFile, 'utf-8')
)

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected!')

    await TeamMember.deleteMany({})
    await TeamMember.insertMany(teamData)

    console.log(`${teamData.length} team members added successfully!`)
  } catch (error) {
    console.error('Seeding failed:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedDatabase()
