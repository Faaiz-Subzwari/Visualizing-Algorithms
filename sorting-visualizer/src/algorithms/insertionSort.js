function insertionSort(array) {
  const arr = [...array]
  const steps = []

  steps.push({
    array: [...arr],
    activeIndices: [],
    description: 'Starting array',
  })

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i]
    let j = i

    steps.push({
      array: [...arr],
      activeIndices: [i],
      description: `Selecting ${key}`,
    })

    while (j > 0 && arr[j - 1] > key) {
      steps.push({
        array: [...arr],
        activeIndices: [j - 1, j],
        description: `Comparing ${arr[j - 1]} and ${key}`,
      })

      arr[j] = arr[j - 1]

      steps.push({
        array: [...arr],
        activeIndices: [j - 1, j],
        description: `Moving ${arr[j - 1]} to the right`,
      })

      j--
    }

    arr[j] = key

    steps.push({
      array: [...arr],
      activeIndices: [j],
      description: `Inserting ${key} at index ${j}`,
    })
  }

  steps.push({
    array: [...arr],
    activeIndices: [],
    description: 'Sorting complete!',
  })

  return steps
}

export default insertionSort