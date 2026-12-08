
import { useState, useEffect } from 'react'

import ArrayVisualizer from '../components/ArrayVisualizer'
import countingSort from '../algorithms/countingSort'

function CountingSort() {
  const [array, setArray] = useState([4, 2, 2, 8, 3, 3, 1])
  const [steps, setSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(500)

  // Generate a new random array
  const generateArray = () => {
    const newArray = Array.from(
      { length: 10 },
      () => Math.floor(Math.random() * 10)
    )

    setArray(newArray)
    setSteps([])
    setCurrentStep(0)
    setIsPlaying(false)
  }

  // Generate sorting steps
  const startSorting = () => {
    const sortingSteps = countingSort(array)

    setSteps(sortingSteps)
    setCurrentStep(0)
    setIsPlaying(true)
  }

  // Automatically advance through steps
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return

    if (currentStep >= steps.length - 1) {
      setIsPlaying(false)
      return
    }

    const timer = setTimeout(() => {
      setCurrentStep(prev => prev + 1)
    }, speed)

    return () => clearTimeout(timer)
  }, [isPlaying, currentStep, steps, speed])

  // Step forward
  const nextStep = () => {
    setIsPlaying(false)
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
  }

  // Step backward
  const previousStep = () => {
    setIsPlaying(false)
    setCurrentStep(prev => Math.max(prev - 1, 0))
  }

  // Reset visualization
  const reset = () => {
    setIsPlaying(false)
    setCurrentStep(0)
    setSteps([])
  }

  const currentFrame = steps[currentStep]

  // Configure the arrays displayed by ArrayVisualizer
  const arrays = currentFrame
    ? [
        {
          title: 'Input / Sorted Array',
          values: currentFrame.original,
          activeIndices: currentFrame.activeOriginal,
          highlightColor: '#f59e0b'
        },
        {
          title: 'Count Array',
          values: currentFrame.count,
          activeIndices: currentFrame.activeCount,
          highlightColor: '#10b981'
        }
      ]
    : [
        {
          title: 'Input Array',
          values: array,
          activeIndices: []
        }
      ]

  return (
    <main className="page-container">
      <h1>Counting Sort</h1>

      <p className="description">
        Counting Sort sorts elements by counting how many times
        each value appears in the input array.
      </p>

      <section className="visualization-container">

        <ArrayVisualizer arrays={arrays} />

        <p className="step-description">
          {currentFrame?.description || 'Ready to sort'}
        </p>

        <div className="controls">

          <button onClick={generateArray}>
            Generate Array
          </button>

          <button
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false)
              } else if (steps.length > 0) {
                setIsPlaying(true)
              } else {
                startSorting()
              }
            }}
          >
            {isPlaying ? 'Pause' : 'Start'}
          </button>

          <button
            onClick={previousStep}
            disabled={!steps.length || currentStep === 0}
          >
            Previous
          </button>

          <button
            onClick={nextStep}
            disabled={!steps.length || currentStep >= steps.length - 1}
          >
            Next
          </button>

          <button onClick={reset}>
            Reset
          </button>

        </div>

        <div className="speed-control">
          <label htmlFor="speed">Animation Speed</label>

          <select
            id="speed"
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
          >
            <option value={1000}>Slow</option>
            <option value={500}>Normal</option>
            <option value={100}>Fast</option>
          </select>
        </div>

        {steps.length > 0 && (
          <p>
            Step: {currentStep + 1} / {steps.length}
          </p>
        )}

      </section>
    </main>
  )
}

export default CountingSort
