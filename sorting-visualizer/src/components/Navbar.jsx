
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const algorithms = [
    { name: 'Insertion Sort', path: '/insertion-sort' },
    { name: 'Bubble Sort', path: '/bubble-sort' },
    { name: 'Selection Sort', path: '/selection-sort' },
    { name: 'Counting Sort', path: '/counting-sort' },
  ]

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Sorting Visualizer
      </Link>

      <div className="nav-links">
        <div className="dropdown">
          <button
            className="dropdown-toggle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Algorithms ▼
          </button>

          {dropdownOpen && (
            <div className="dropdown-menu">
              {algorithms.map((algorithm) => (
                <Link
                  key={algorithm.path}
                  to={algorithm.path}
                  onClick={() => setDropdownOpen(false)}
                >
                  {algorithm.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
