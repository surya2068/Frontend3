import { useEffect, useState } from 'react'
import axios from 'axios'
import './style.css'

function ViewAllCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const URL = 'http://localhost:2020/customerapi/displayall'

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get(URL)
        setCustomers(response.data)
        setMessage('')
        setError('')
      } catch (err) {
        setMessage('')
        if (!err.response) {
          setError('Network Error - Server not responding')
        } else if (err.response?.status === 500) {
          setError('Internal Server Error - Failed to fetch customers')
        } else {
          setError('Bad Request - Unable to fetch customers')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [URL])

  return (
    <section className="page-section">
      <h2>View All Customers</h2>
      {message && <p className="form-message">{message}</p>}
      {error && <p className="form-error">{error}</p>}
      {loading && <p className="table-info">Loading customers...</p>}
      {!loading && customers.length === 0 && !error && (
        <p className="table-info">No customers found.</p>
      )}

      {!loading && customers.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Salary</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.gender}</td>
                  <td>{customer.salary}</td>
                  <td>{customer.email}</td>
                  <td>{customer.contact}</td>
                  <td>{customer.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ViewAllCustomers
