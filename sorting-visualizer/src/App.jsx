import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import InsertionSort from './pages/InsertionSort'
import SelectionSort from './pages/SelectionSort'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/insertion-sort" element={<InsertionSort />} />
        <Route path="/selection-sort" element={<SelectionSort />} />
      </Routes>
    </>
  )
}

export default App