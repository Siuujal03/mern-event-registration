const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  eventName: {
    type: String,
    required: true
  },

  ticketType: {
    type: String,
    required: true
  },

  registrationDate: {
    type: Date,
    default: Date.now
  }

});

module.exports =
mongoose.model('EventRegistration', registrationSchema);