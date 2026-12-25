// The optional observe callbacks let the guided demo replay these exact operations.
// They stay unset, and cost nothing, while the app is in normal use.

// Both Dijkstra's frontier and the event calendar extract the smallest key first.
export class MinHeap {
  items = []
  observe = null
  peek() {
    return this.items[0]
  }
  push(key, value) {
    const a = this.items
    let i = a.length
    while (i > 0) {
      const parent = (i - 1) >> 1
      this.observe?.('up', { hole: i, other: parent, key, value })
      if (a[parent].key <= key) break
      a[i] = a[parent]
      i = parent
    }
    a[i] = { key, value }
    this.observe?.('placed', { hole: i })
  }
  pop() {
    const a = this.items
    if (!a.length) return
    const first = a[0],
      tail = a.pop()
    if (a.length) {
      let i = 0
      while (2 * i + 1 < a.length) {
        let child = 2 * i + 1
        if (a[child + 1]?.key < a[child].key) child++
        this.observe?.('down', { hole: i, other: child, ...tail })
        if (a[child].key >= tail.key) break
        a[i] = a[child]
        i = child
      }
      a[i] = tail
      this.observe?.('settled', { hole: i })
    }
    return first
  }
}

export class Queue {
  data = new Map()
  head = 0
  tail = 0
  get size() {
    return this.data.size
  }
  enqueue(id) {
    this.data.set(this.tail++, id)
  }
  dequeue() {
    if (!this.size) return
    const id = this.data.get(this.head)
    this.data.delete(this.head++)
    return id
  }
  values() {
    return this.data.values()
  }
}

export class DisjointSet {
  observe = null
  constructor(ids) {
    this.parents = new Map(ids.map((id) => [id, id]))
    this.sizes = new Map(ids.map((id) => [id, 1]))
  }
  find(id) {
    const p = this.parents.get(id)
    if (p !== id) this.parents.set(id, this.find(p))
    return this.parents.get(id)
  }
  union(a, b) {
    let x = this.find(a),
      y = this.find(b)
    this.observe?.('roots', { a, b, x, y })
    if (x === y) return
    if (this.sizes.get(x) < this.sizes.get(y)) [x, y] = [y, x]
    this.parents.set(y, x)
    this.sizes.set(x, this.sizes.get(x) + this.sizes.get(y))
    this.observe?.('attached', { root: x, child: y })
  }
}

// Range sum and maximum for a rolling day of one-minute power samples.
export class SegmentTree {
  observe = null
  constructor(capacity) {
    this.n = 2 ** Math.ceil(Math.log2(capacity))
    this.sum = new Float64Array(this.n * 2)
    this.max = new Float64Array(this.n * 2)
  }
  set(index, value) {
    let i = this.n + index
    this.sum[i] = this.max[i] = value
    this.observe?.('leaf', { i })
    while ((i >>= 1)) {
      this.sum[i] = this.sum[2 * i] + this.sum[2 * i + 1]
      this.max[i] = Math.max(this.max[2 * i], this.max[2 * i + 1])
      this.observe?.('combine', { i })
    }
  }
  query(start, end) {
    let sum = 0,
      peak = 0
    const add = (i) => {
      sum += this.sum[i]
      peak = Math.max(peak, this.max[i])
      this.observe?.('include', { i, sum, peak })
    }
    for (let l = start + this.n, r = end + this.n; l < r; l >>= 1, r >>= 1) {
      if (l & 1) add(l++)
      if (r & 1) add(--r)
    }
    return { sum, peak }
  }
}
