import { NavLink } from 'react-router-dom'
import { Route, Routes } from 'react-router-dom'
import AddCustomer from './AddCustomer'
import ViewAllCustomers from './ViewAllCustomers'
import './style.css'

function NavBar() {
  return (
    <>
      <header className="navbar">
        <h1 className="brand">React with Spring Boot Integration</h1>
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'active-link' : '')}
              >
                Add Customer
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/customers"
                className={({ isActive }) => (isActive ? 'active-link' : '')}
              >
                View All Customers
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<AddCustomer />} />
        <Route path="/customers" element={<ViewAllCustomers />} />
      </Routes>
    </>
  )
}

export default NavBar
