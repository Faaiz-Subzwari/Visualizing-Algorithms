function bubbleSort(array) {
    const arr = [...array]
    const steps = []

    steps.push({
        array: [...arr],
        activeIndices: [],
        description: 'Starting array',
    })

    for (let i = 0; i < arr.length; i++) {
        for(let j = 0; j < arr.length - 1 - i; j++){
            steps.push({
                array: [...arr],
                activeIndices: [j, j+1],
                description: `Comparing ${arr[j]} and ${arr[j+1]}`,
            })
            if(arr[j + 1] < arr[j]){
                steps.push({
                    array: [...arr],
                    activeIndices: [j, j+1],
                    description: `Swapping ${arr[j]}, ${arr[j+1]}`
                })
                const num = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = num
            }
        }
    }

    steps.push({
        array: [...arr],
        activeIndices: [],
        description: 'Sorting complete!',
    })

    return steps
}

export default bubbleSort