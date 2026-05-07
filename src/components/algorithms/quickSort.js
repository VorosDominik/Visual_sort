export function quickSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length
  const fixed = []

  function pushStep(comparing, swapped = false) {
    steps.push({
      array: [...array],
      comparing,
      swapped,
      fixed: [...fixed]
    })
  }

  function partition(left, right) {
    const pivot = array[right]
    let i = left
    for (let j = left; j < right; j++) {
      pushStep([j, right], false)
      if (array[j] < pivot) {
        [array[i], array[j]] = [array[j], array[i]]
        pushStep([i, j], true)
        i += 1
      }
    }
    [array[i], array[right]] = [array[right], array[i]]
    pushStep([i, right], true)
    fixed.push(i)
    pushStep([], false)
    return i
  }

  function sort(left, right) {
    if (left >= right) return
    const pivotIndex = partition(left, right)
    sort(left, pivotIndex - 1)
    sort(pivotIndex + 1, right)
  }

  sort(0, n - 1)

  steps.push({
    array: [...array],
    comparing: [],
    swapped: false,
    fixed: Array.from({ length: n }, (_, index) => index)
  })

  return steps
}
