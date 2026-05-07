
export function bubbleSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length
  const fixed = []

  for (let i = 0; i < n - 1; i++) {
    let swapped = false

    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...array],
        comparing: [j, j + 1],
        swapped: false,
        fixed: [...fixed]
      })

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]]
        swapped = true

        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          swapped: true,
          fixed: [...fixed]
        })
      }
    }

    fixed.push(n - i - 1)
    steps.push({
      array: [...array],
      comparing: [],
      swapped: false,
      fixed: [...fixed]
    })

    if (!swapped) break
  }

  const finalFixed = fixed.length === n ? [...fixed] : Array.from({ length: n }, (_, index) => index)

  steps.push({
    array: [...array],
    comparing: [],
    swapped: false,
    fixed: finalFixed
  })

  return steps
}
