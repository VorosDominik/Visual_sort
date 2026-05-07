export function mergeSort(arr) {
  const steps = []
  const array = [...arr]
  const n = array.length

  function pushStep(comparing, swapped = false, fixed = []) {
    steps.push({
      array: [...array],
      comparing,
      swapped,
      fixed: [...fixed]
    })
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

  function sort(left, right) {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    sort(left, mid)
    sort(mid + 1, right)
    merge(left, mid, right)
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
