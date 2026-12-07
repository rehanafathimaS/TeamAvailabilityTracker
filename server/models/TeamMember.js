
const mongoose = require('mongoose')

const teamMemberSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Available', 'Busy', 'Away'],
    default: 'Available'
  },
  timezone: {
    type: String,
    required: true
  }
})

module.exports = mongoose.model('TeamMember', teamMemberSchema)
