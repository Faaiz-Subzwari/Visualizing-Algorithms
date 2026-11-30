import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Sorting Visualizer
      </Link>

      <div className="nav-links">
        <Link to="/insertion-sort">Insertion Sort</Link>
        <Link to="/selection-sort">Selection Sort</Link>
        <Link to="/bubble-sort">Bubble Sort</Link>
      </div>
    </nav>
  )
}

export default Navbar