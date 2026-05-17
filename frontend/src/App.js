import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [registrations, setRegistrations] = useState([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventName, setEventName] =
    useState('Tech Conference 2026');

  const [ticketType, setTicketType] =
    useState('Standard');

  const [editId, setEditId] = useState(null);

  const API =
    'http://localhost:5000/registrations';

  const fetchRegistrations = async () => {

    const res = await axios.get(API);

    setRegistrations(res.data);

  };

  useEffect(() => {
    fetchRegistrations();
  }, []);


  // SAVE REGISTRATION
  const saveRegistration = async () => {

    if(!name || !email) {
      alert('All fields required');
      return;
    }

    const registrationData = {

      name,
      email,
      eventName,
      ticketType

    };

    // UPDATE
    if(editId) {

      await axios.put(
        `${API}/${editId}`,
        registrationData
      );

      setEditId(null);

    }

    // CREATE
    else {

      await axios.post(API, registrationData);

    }

    setName('');
    setEmail('');
    setEventName('Tech Conference 2026');
    setTicketType('Standard');

    fetchRegistrations();

  };


  // DELETE REGISTRATION
  const deleteRegistration = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchRegistrations();

  };


  // EDIT REGISTRATION
  const editRegistration = (registration) => {

    setName(registration.name);
    setEmail(registration.email);
    setEventName(registration.eventName);
    setTicketType(registration.ticketType);

    setEditId(registration._id);

  };


  return (

    <div>

      <div className='hero'>

        <h1>Tech Conference 2026</h1>

        <p>
          Register now for the biggest developer
          conference of the year
        </p>

      </div>


      <div className='stats'>

        <div className='stat-card'>

          <h2>{registrations.length}</h2>

          <p>Total Registrations</p>

        </div>

        <div className='stat-card'>

          <h2>3</h2>

          <p>Ticket Categories</p>

        </div>

      </div>


      <div className='registration-form'>

        <h2>Event Registration</h2>

        <input
          type='text'
          placeholder='Participant Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type='email'
          placeholder='Email Address'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        >
          <option>Tech Conference 2026</option>
          <option>Cloud Expo 2026</option>
          <option>AI Summit 2026</option>
        </select>

        <select
          value={ticketType}
          onChange={(e) => setTicketType(e.target.value)}
        >
          <option>Standard</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <button onClick={saveRegistration}>

          {
            editId
            ? 'Update Registration'
            : 'Register Now'
          }

        </button>

      </div>


      <div className='registrations-container'>

        {
          registrations.map(registration => (

            <div
              className='registration-card'
              key={registration._id}
            >

              <h2>{registration.name}</h2>

              <p>{registration.email}</p>

              <p>
                Event:
                {' '}
                {registration.eventName}
              </p>

              <span className='ticket-badge'>
                {registration.ticketType}
              </span>

              <div className='buttons'>

                <button
                  onClick={() =>
                    editRegistration(registration)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteRegistration(registration._id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;