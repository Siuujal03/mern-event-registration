const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const EventRegistration =
require('./models/EventRegistration');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


// GET REGISTRATIONS
app.get('/registrations', async (req, res) => {

  const registrations =
    await EventRegistration.find();

  res.json(registrations);

});


// ADD REGISTRATION
app.post('/registrations', async (req, res) => {

  const registration =
    new EventRegistration({

      name: req.body.name,
      email: req.body.email,
      eventName: req.body.eventName,
      ticketType: req.body.ticketType

    });

  await registration.save();

  res.json(registration);

});


// UPDATE REGISTRATION
app.put('/registrations/:id', async (req, res) => {

  const updatedRegistration =
    await EventRegistration.findByIdAndUpdate(

      req.params.id,

      {
        name: req.body.name,
        email: req.body.email,
        eventName: req.body.eventName,
        ticketType: req.body.ticketType
      },

      { new: true }

    );

  res.json(updatedRegistration);

});


// DELETE REGISTRATION
app.delete('/registrations/:id', async (req, res) => {

  await EventRegistration.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: 'Registration Deleted'
  });

});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});