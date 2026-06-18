import { BrowserRouter } from 'react-router-dom'
import NavBar from './NavBar'
import './style.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <NavBar />
      </div>
    </BrowserRouter>
  )
}

export default App
