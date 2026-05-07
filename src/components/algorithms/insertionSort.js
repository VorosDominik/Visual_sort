export function insertionSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length
  const fixed = []

  if (n === 0) {
    return steps
  }

  fixed.push(0)
  steps.push({
    array: [...array],
    comparing: [],
    swapped: false,
    fixed: [...fixed]
  })

  for (let i = 1; i < n; i++) {
    const key = array[i]
    let j = i - 1

    while (j >= 0) {
      steps.push({
        array: [...array],
        comparing: [j, i],
        swapped: false,
        fixed: [...fixed]
      })

      if (array[j] > key) {
        array[j + 1] = array[j]
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          swapped: true,
          fixed: [...fixed]
        })
        j -= 1
      } else {
        break
      }
    }

    array[j + 1] = key
    steps.push({
      array: [...array],
      comparing: [j + 1],
      swapped: true,
      fixed: [...fixed]
    })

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
