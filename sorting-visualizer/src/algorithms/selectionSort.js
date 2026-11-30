function selectionSort(array) {
    const arr = [...array]
    const steps = []

    steps.push({
        array: [...arr],
        activeIndices: [],
        description: 'Starting array',
    })

    for (let i = 0; i < arr.length; i++) {
        let smallest_idx = i

        steps.push({
            array: [...arr],
            activeIndices: [i],
            description: `Selecting ${arr[i]}`,
        })

        for (let j = i + 1; j < arr.length; j++){
            steps.push({
                array:[...arr],
                activeIndices:[i, j],
                description: `Comparing ${arr[smallest_idx]} and ${arr[j]}`
            })
         
            if (arr[j] < arr[smallest_idx]){
            smallest_idx = j
            steps.push({
                array:[...arr],
                activeIndices:[i, j],
                description:`New smallest number ${arr[smallest_idx]} found`
            })
        }
        }        

        steps.push({
            array: [...arr],
            activeIndices: [smallest_idx],
            description: `Inserting ${arr[smallest_idx]} at index ${i}`,
        })

        const num = arr[i]
        arr[i] = arr[smallest_idx]
        arr[smallest_idx] = num
    }

    steps.push({
        array: [...arr],
        activeIndices: [],
        description: 'Sorting complete!',
    })

    return steps
}

export default selectionSort