import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import InsertionSort from './pages/InsertionSort'
import SelectionSort from './pages/SelectionSort'
import BubbleSort from './pages/BubbleSort'
import CountingSort from './pages/CountingSort'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/insertion-sort" element={<InsertionSort />} />
        <Route path="/selection-sort" element={<SelectionSort />} />
        <Route path="/bubble-sort" element={<BubbleSort />} />
        <Route path="/counting-sort" element={<CountingSort/>} />
      </Routes>
    </>
  )
}

export default App