import { MinHeap } from './structures.js'

// Minutes remaining on the four ports, followed by any queued sessions.
// Comparable charging rates let travel time and port turnover influence the ranking.
export const stations = [
  { id: 'west', name: 'West End', node: '-2,0', dx: -1, dz: 1, rate: 135, initial: [7, 16, 6, 5, 14, 10] },
  { id: 'park', name: 'Park Avenue', node: '-1,-2', dx: 1, dz: -1, rate: 140, initial: [8, 12] },
  { id: 'river', name: 'Riverside', node: '1,-2', dx: -1, dz: -1, rate: 150, initial: [10, 15] },
  { id: 'harbor', name: 'Harbor Point', node: '2,-1', dx: 1, dz: -1, rate: 145, initial: [17, 9, 11] },
  { id: 'east', name: 'East Market', node: '2,1', dx: 1, dz: -1, rate: 135, initial: [5, 14, 23, 4, 18] },
]
export const feeders = [
  ['Grid', 'west'],
  ['west', 'park'],
  ['Grid', 'river'],
  ['Grid', 'east'],
  ['east', 'harbor'],
]
export const origins = {
  '-1,2': 'Market Street',
  '-2,1': 'Civic Square',
  '0,2': 'South Bank',
  '0,-1': 'Museum Road',
  '2,0': 'Harbor Road',
  '-2,-2': 'North Plaza',
}
export const point = (id) => id.split(',').map((n) => Number(n) * 50)
export const bay = (s) => {
  const [x, z] = point(s.node)
  return [x + s.dx * 13, z + s.dz * 11]
}
export const link = (a, b) => [a, b].sort().join('|')
export const bridge = (z) => Math.abs(z % 2) === 1
const express = ['-1,2', '-1,1', '0,1', '0,0', '0,-1', '1,-1', '1,-2']
const fast = new Set(express.slice(1).map((id, i) => link(express[i], id)))
export const roads = new Map()
for (let x = -3; x <= 3; x++) {
  for (let z = -3; z <= 3; z++) {
    const a = [x, z].join()
    roads.set(a, [])
    const connect = (b) => {
      const key = link(a, b)
      const minutes = fast.has(key) ? 1.2 : 1.65 + Math.abs((x * 3 + z * 7) % 4) * 0.15
      roads.get(a).push({ to: b, minutes, key })
      roads.get(b).push({ to: a, minutes, key })
    }
    if (z > -3) connect([x, z - 1].join())
    if (x > -3 && (x !== 2 || bridge(z))) connect([x - 1, z].join())
  }
}

// The six named landmarks and every other road junction are valid starts.
for (const id of roads.keys()) {
  const [x, z] = id.split(',').map(Number)
  origins[id] ??= 'Junction ' + 'ABCDEFG'[x + 3] + (z + 4)
}

export function shortestPaths(from, closed, byDistance = false, observe) {
  const dist = new Map([[from, 0]])
  const minutes = new Map([[from, 0]])
  const visited = []
  const parent = new Map()
  const frontier = new MinHeap()
  frontier.push(0, from)
  observe?.('start', { dist, parent, frontier })
  while (frontier.peek()) {
    const { key: cost, value: node } = frontier.pop()
    observe?.('pop', { node, cost })
    if (cost > dist.get(node)) continue
    visited.push({ node, cost })
    for (const road of roads.get(node)) {
      const time = cost + (byDistance ? 1 : road.minutes)
      observe?.('try', { node, road, time })
      if (closed.has(road.key) || time >= (dist.get(road.to) ?? Infinity)) continue
      parent.set(road.to, node)
      minutes.set(road.to, minutes.get(node) + road.minutes)
      dist.set(road.to, time)
      frontier.push(time, road.to)
    }
    observe?.('expanded', { node, cost })
  }
  return (node) => {
    if (!dist.has(node)) return null
    const nodes = []
    for (let at = node; at; at = parent.get(at)) nodes.unshift(at)
    const exploration = visited
      .slice(1, visited.findIndex((p) => p.node === node) + 1)
      .map((p) => ({ from: parent.get(p.node), to: p.node, cost: p.cost }))
    return {
      nodes,
      times: nodes.map((id) => minutes.get(id)),
      exploration,
      minutes: minutes.get(node) + 0.8,
      km: (nodes.length - 1) * 0.5 + 0.2,
    }
  }
}
