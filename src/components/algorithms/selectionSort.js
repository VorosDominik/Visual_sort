export function selectionSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length
  const fixed = []

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...array],
        comparing: [minIndex, j],
        swapped: false,
        fixed: [...fixed]
      })

      if (array[j] < array[minIndex]) {
        minIndex = j
        steps.push({
          array: [...array],
          comparing: [minIndex, j],
          swapped: false,
          fixed: [...fixed]
        })
      }
    }

    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]]
      steps.push({
        array: [...array],
        comparing: [i, minIndex],
        swapped: true,
        fixed: [...fixed]
      })
    }

    fixed.push(i)
    steps.push({
      array: [...array],
      comparing: [],
      swapped: false,
      fixed: [...fixed]
    })
  }

  steps.push({
    array: [...array],
    comparing: [],
    swapped: false,
    fixed: Array.from({ length: n }, (_, index) => index)
  })

  return steps
}
