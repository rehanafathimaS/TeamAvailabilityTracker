
const express = require('express')
const router = express.Router()

const TeamMember = require('../models/TeamMember')

// Get all team members
router.get('/', async (req, res) => {
  try {
    const team = await TeamMember.find().sort({ id: 1 })
    res.json(team)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch team members' })
  }
})

// Get one team member
router.get('/:id', async (req, res) => {
  try {
    const member = await TeamMember.findOne({
      id: Number(req.params.id)
    })

    if (!member) {
      return res.status(404).json({ message: 'Team member not found' })
    }

    res.json(member)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch team member' })
  }
})

// Update team member availability
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body

    if (!['Available', 'Busy', 'Away'].includes(status)) {
      return res.status(400).json({ message: 'Invalid availability status' })
    }

    const member = await TeamMember.findOneAndUpdate(
      { id: Number(req.params.id) },
      { status },
      { new: true, runValidators: true }
    )

    if (!member) {
      return res.status(404).json({ message: 'Team member not found' })
    }

    res.json(member)
  } catch (error) {
    res.status(500).json({ message: 'Failed to update availability' })
  }
})

module.exports = router
