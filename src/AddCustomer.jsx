import { useState } from 'react'
import axios from 'axios'
import './style.css'

const initialFormData = {
  name: '',
  gender: '',
  salary: '',
  email: '',
  contact: '',
  location: '',
  password:''
}

function AddCustomer() {
  const [formData, setFormData] = useState(initialFormData)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const URL = "http://localhost:2020/customerapi/add"

    const handleChange = (e) => 
  {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => 
  {
    e.preventDefault()

    try 
    {
      const response = await axios.post(URL, formData)

      if (response.status === 201) 
      {
        setMessage(response.data)
        setError('')
        setFormData(initialFormData)
      }
    } 
    catch (err) 
    {
      setMessage('')

      if (err.response?.status === 500) 
      {
        setError('Internal Server Error - Failed to add customer')
      } 
      else if (err.request) 
      {
        setError('Network Error - Server not responding')
      } 
      else 
      {
        setError('Bad Request - Check your input')
      }
    }
  }

  return (
    <section className="page-section">
      <h2>Add Customer</h2>
      {message && <p className="form-message">{message}</p>}
      {error && <p className="form-error">{error}</p>}
      <form className="customer-form" onSubmit={handleSubmit}>
       

        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter customer name"
          value={formData.name}
          onChange={handleChange}
        />

        <label htmlFor="gender">Gender</label>
        <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
          <option value="" disabled>
            Select gender
          </option>
          <option value="MALE">MALE</option>
          <option value="FEMALE">FEMALE</option>
          <option value="OTHER">OTHER</option>
        </select>

        <label htmlFor="salary">Salary</label>
        <input
          id="salary"
          name="salary"
          type="number"
          placeholder="Enter salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter customer email"
          value={formData.email}
          onChange={handleChange}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter customer password"
          value={formData.password}
          onChange={handleChange}
        />

        <label htmlFor="contact">Contact</label>
        <input
          id="contact"
          name="contact"
          type="tel"
          placeholder="Enter contact number"
          value={formData.contact}
          onChange={handleChange}
        />

        <label htmlFor="location">Location</label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Enter location"
          value={formData.location}
          onChange={handleChange}
        />

        <button type="submit">Save Customer</button>
      </form>
    </section>
  )
}

export default AddCustomer
