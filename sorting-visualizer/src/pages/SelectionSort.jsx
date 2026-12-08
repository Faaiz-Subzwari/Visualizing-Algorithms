import { useState, useEffect } from 'react'

import ArrayVisualizer from '../components/ArrayVisualizer'
import selectionSort from '../algorithms/selectionSort'

function SelectionSort() {
    const [array, setArray] = useState([5, 3, 8, 1, 4, 7, 2])
    const [steps, setSteps] = useState([])
    const [currentStep, setCurrentStep] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState(500)

    const generateArray = () => {
        const newArray = Array.from(
            { length: 15 },
            () => Math.floor(Math.random() * 100) + 1
        )

        setArray(newArray)
        setSteps([])
        setCurrentStep(0)
        setIsPlaying(false)
    }

    const startSorting = () => {
        const sortingSteps = selectionSort(array)

        setSteps(sortingSteps)
        setCurrentStep(0)
        setIsPlaying(true)
    }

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

    const nextStep = () => {
        setIsPlaying(false)
        setCurrentStep(prev =>
            Math.min(prev + 1, steps.length - 1)
        )
    }

    const previousStep = () => {
        setIsPlaying(false)

        setCurrentStep(prev => Math.max(prev - 1, 0))
    }

    const reset = () => {
        setIsPlaying(false)
        setCurrentStep(0)
        setSteps([])
    }

    const currentFrame = steps[currentStep]

    const displayedArray = currentFrame
        ? currentFrame.array
        : array

    return (
        <main className="page-container">
            <h1>Selection Sort</h1>

            <p className="description">
                Selection Sort sorts the array by iterating through the entire array, finding the smallest element,
                and swapping it into the start of the array.
            </p>

            <section className="visualization-container">

                <ArrayVisualizer
                    arrays={[
                        {
                            title: `Array`,
                            values: displayedArray,
                            activeIndices: currentFrame?.activeIndices || []
                        }
                    ]}
                />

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

                    <button onClick={previousStep} disabled={!steps.length || currentStep === 0}>
                        Previous
                    </button>

                    <button onClick={nextStep} disabled={!steps.length || currentStep >= steps.length - 1}>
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

export default SelectionSort