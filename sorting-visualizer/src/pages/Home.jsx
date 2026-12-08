import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="page-container">
      <h1>Sorting Algorithm Visualizer</h1>

      <p className="description">
        Explore different sorting algorithms and watch how
        they organize data step by step.
      </p>

      <div className="algorithm-list">
        <Link to="/insertion-sort" className="algorithm-card">
          <h2>Insertion Sort</h2>
          <p>O(n²) Average Time Complexity</p>
          <span>Explore Algorithm →</span>
        </Link>
        <Link to ="/selection-sort" className="algorithm-card">
            <h2>Selection Sort</h2>
            <p>O(n²) Average Time Complexity</p>
            <span>Explore Algorithm →</span>
        </Link>
        <Link to="/bubble-sort" className="algorithm-card">
            <h2>Bubble Sort</h2>
            <p>O(n²) Average Time Complexity</p>
            <span>Explore Algorithm →</span>
        </Link>
        <Link to="/counting-sort" className="algorithm-card">
            <h2>Counting Sort</h2>
            <p>O(n) Average Time Complexity</p>
            <span>Explore Algorithm →</span>
        </Link>
      </div>
    </main>
  )
}

export default Home