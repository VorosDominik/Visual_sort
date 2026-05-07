export function timSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length
  const fixed = []
  const minRun = Math.min(8, n)

  function pushStep(comparing, swapped = false) {
    steps.push({
      array: [...array],
      comparing,
      swapped,
      fixed: [...fixed]
    })
  }

  function insertionSortSegment(left, right) {
    for (let i = left + 1; i <= right; i++) {
      const key = array[i]
      let j = i - 1
      while (j >= left) {
        pushStep([j, i], false)
        if (array[j] > key) {
          array[j + 1] = array[j]
          pushStep([j, j + 1], true)
          j -= 1
        } else {
          break
        }
      }
      array[j + 1] = key
      pushStep([j + 1], true)
    }
  }

  function merge(left, mid, right) {
    const temp = []
    let i = left
    let j = mid + 1
    while (i <= mid && j <= right) {
      pushStep([i, j], false)
      if (array[i] <= array[j]) {
        temp.push(array[i++])
      } else {
        temp.push(array[j++])
      }
    }
    while (i <= mid) {
      temp.push(array[i++])
    }
    while (j <= right) {
      temp.push(array[j++])
    }
    for (let k = 0; k < temp.length; k++) {
      array[left + k] = temp[k]
      pushStep([left + k], true)
    }
  }

  for (let start = 0; start < n; start += minRun) {
    insertionSortSegment(start, Math.min(start + minRun - 1, n - 1))
  }

  let size = minRun
  while (size < n) {
    for (let left = 0; left < n; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1)
      const right = Math.min(left + 2 * size - 1, n - 1)
      if (mid < right) {
        merge(left, mid, right)
      }
    }
    size *= 2
  }

  steps.push({
    array: [...array],
    comparing: [],
    swapped: false,
    fixed: Array.from({ length: n }, (_, index) => index)
  })

  return steps
}
