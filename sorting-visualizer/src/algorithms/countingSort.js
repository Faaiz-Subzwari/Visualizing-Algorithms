function countingSort(array) {
  const arr = [...array]
  const max = Math.max(...arr)
  const count = new Array(max + 1).fill(0)

  const steps = []

  steps.push({
    original: [...arr],
    count: [...count],
    activeOriginal: [],
    activeCount: [],
    description: 'Starting Counting Sort'
  })

  for (let i = 0; i < arr.length; i++) {
    count[arr[i]]++

    steps.push({
      original: [...arr],
      count: [...count],
      activeOriginal: [i],
      activeCount: [arr[i]],
      description: `Counting occurrences of ${arr[i]}`
    })
  }

  let index = 0

  for (let i = 0; i < count.length; i++) {
    while (count[i] > 0) {
      arr[index] = i
      count[i]--
      index++

      steps.push({
        original: [...arr],
        count: [...count],
        activeOriginal: [index - 1],
        activeCount: [i],
        description: `Placing ${i} into the sorted array`
      })
    }
  }

  steps.push({
    original: [...arr],
    count: [...count],
    activeOriginal: [],
    activeCount: [],
    description: 'Sorting complete!'
  })

  return steps
}

export default countingSort
