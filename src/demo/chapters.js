import { MinHeap, DisjointSet, SegmentTree } from '../structures.js'
import { feeders, link, origins, roads, shortestPaths, stations } from '../network.js'
import { Simulation } from '../simulation.js'

// Every chapter replays the project's own classes and records what they did.
// Nothing here draws. Each idea is one screen of text plus a short live run.
// A frame of that run says which source lines are executing, what the figure
// holds and what the city should show.

export const num = (n, digits = 2) => String(+(n + 1e-9).toFixed(digits))
const names = Object.fromEntries(stations.map((s) => [s.id, s.name]))
names.Grid = 'Grid'
export const nameOf = (id) => names[id]
const HOME = '-1,2'

const uids = new WeakMap()
let serial = 0
const uid = (item) => {
  if (!uids.has(item)) uids.set(item, ++serial)
  return uids.get(item)
}
export const heapItems = (heap) => heap.items.map((it) => ({ id: uid(it), key: it.key, value: it.value }))

// Run one heap operation and return each comparison it made.
export function traceHeap(heap, run) {
  const events = []
  const pending = { id: ++serial }
  heap.observe = (type, d) => {
    if (type === 'placed') uids.set(heap.items[d.hole], pending.id)
    const items = heapItems(heap)
    if (type === 'up' || type === 'down') {
      const held = { id: type === 'up' ? pending.id : tail, key: d.key, value: d.value }
      items[d.hole] = held
      events.push({ type, items, hot: d.hole, versus: d.other, key: d.key, otherKey: heap.items[d.other].key })
    } else events.push({ type, items, hot: d.hole })
  }
  const tail = heap.items.length ? uid(heap.items.at(-1)) : 0
  const result = run(heap)
  heap.observe = null
  return { events, result }
}

function graphRun() {
  const list = roads.get(HOME)
  const all = Object.fromEntries([...roads.keys()].map((id) => [id, 'open']))
  const edges = Object.fromEntries([...roads.values()].flat().map((r) => [r.key, 'open']))
  const gaps = [-2, 0, 2].map((z) => link('1,' + z, '2,' + z))
  const road = link(HOME, '-1,1')
  return [
    {
      now: `The whole city: ${roads.size} junctions, ${Object.keys(edges).length} roads`,
      block: 'roads',
      hit: ['const roads = new Map()'],
      fig: { kind: 'list', node: HOME, show: 0 },
      map: { nodes: all, edges },
      ms: 3500,
    },
    {
      now: 'Every road leaving Market Street, with its minutes',
      block: 'roads',
      hit: ['roads.get(a).push', 'const minutes ='],
      fig: { kind: 'list', node: HOME },
      map: {
        nodes: { [HOME]: 'hot', ...Object.fromEntries(list.map((r) => [r.to, 'open'])) },
        edges: Object.fromEntries(list.map((r) => [r.key, 'hot'])),
        weights: Object.fromEntries(list.map((r) => [r.key, num(r.minutes)])),
      },
      ms: 5500,
    },
    {
      now: 'The same road is also stored at its other end',
      block: 'roads',
      hit: ['roads.get(a).push', 'roads.get(b).push'],
      fig: { kind: 'list', node: '-1,1', hot: HOME },
      map: { nodes: { '-1,1': 'hot', [HOME]: 'done' }, edges: { [road]: 'done' } },
      ms: 4500,
    },
    {
      now: 'No bridge here, so there is no entry across the river',
      block: 'roads',
      hit: ['bridge(z)'],
      fig: { kind: 'list', node: '1,0' },
      map: { nodes: { '1,0': 'hot' }, edges: Object.fromEntries(gaps.map((k) => [k, 'cut'])) },
      ms: 4500,
    },
  ]
}

function heapRun() {
  const heap = new MinHeap()
  const run = []
  for (const key of stations[0].initial.slice(0, 4)) {
    const { events } = traceHeap(heap, (h) => h.push(key))
    for (const e of events) {
      if (e.type !== 'up') continue
      const stays = e.otherKey <= e.key
      run.push({
        now: stays ? `Push ${key}: its parent ${e.otherKey} is smaller, so it stays` : `Push ${key}: smaller than its parent ${e.otherKey}, so they swap`,
        block: 'push',
        hit: stays ? ['a[parent].key <= key'] : ['a[parent].key <= key', 'a[i] = a[parent]', 'i = parent'],
        fig: { kind: 'heap', items: e.items, hot: e.hot, versus: e.versus },
        ms: 2200,
      })
    }
    run.push({
      now: `${key} is in place, ${heap.peek().key} is on top`,
      block: 'push',
      hit: ['a[i] = { key, value }'],
      fig: { kind: 'heap', items: heapItems(heap), hot: events.at(-1).hot },
      ms: 1300,
    })
  }
  const { events, result } = traceHeap(heap, (h) => h.pop())
  for (const e of events.filter((e) => e.type === 'down'))
    run.push({
      now: `Pop ${result.key}: the last item, ${e.key}, sinks below ${e.otherKey}`,
      block: 'pop',
      hit: ['const first = a[0]', 'tail = a.pop()', 'a[i] = a[child]'],
      fig: { kind: 'heap', items: e.items, hot: e.hot, versus: e.versus, out: result.key },
      ms: 2600,
    })
  run.push({
    now: `${result.key} came out first, and ${heap.peek().key} is the new smallest`,
    block: 'pop',
    hit: ['a[i] = tail', 'return first'],
    fig: { kind: 'heap', items: heapItems(heap), hot: 0, out: result.key },
    ms: 3000,
  })
  return run
}

export function traceSearch(from = HOME, closed = new Set()) {
  let state
  const done = new Set()
  const frames = []
  const add = (type, extra) =>
    frames.push({
      type,
      dist: new Map(state.dist),
      parent: new Map(state.parent),
      done: new Set(done),
      items: heapItems(state.frontier),
      ...extra,
    })
  const pathTo = shortestPaths(from, closed, false, (type, d) => {
    if (type === 'start') state = d
    if (type === 'pop') {
      const stale = d.cost > state.dist.get(d.node)
      if (!stale) done.add(d.node)
      add(stale ? 'stale' : 'pop', d)
    }
    if (type === 'start' || type === 'expanded') add(type, d)
    if (type === 'try') {
      const old = state.dist.get(d.road.to) ?? Infinity
      add('try', { ...d, old, better: !closed.has(d.road.key) && d.time < old })
    }
  })
  return { frames, pathTo }
}

function searchMap(f) {
  const nodes = {},
    labels = {},
    edges = {}
  for (const [id, d] of f.dist) {
    nodes[id] = f.done.has(id) ? 'done' : 'open'
    labels[id] = num(d)
  }
  for (const [id, p] of f.parent) edges[link(id, p)] = f.done.has(id) ? 'done' : 'open'
  if (f.node) nodes[f.node] = 'hot'
  if (f.type === 'try') edges[f.road.key] = 'hot'
  return { nodes, labels, edges }
}

function dijkstraRun() {
  const { frames, pathTo } = traceSearch()
  const run = frames
    .filter((f) => f.type === 'start' || f.type === 'expanded')
    .map((f, i) => ({
      now: `${f.done.size} of ${roads.size} junctions final`,
      block: 'search',
      hit: ['frontier.pop()', 'of roads.get(node)', 'frontier.push'],
      fig: { kind: 'search', items: f.items, dist: f.dist, done: f.done },
      map: searchMap(f),
      ms: i < 4 ? 1300 : 280,
    }))
  const { dist } = frames.at(-1)
  const chain = [...pathTo(stations.find((s) => s.id === 'river').node).nodes].reverse()
  run.push({
    now: 'Follow the parents back from Riverside to get its route',
    block: 'path',
    hit: ['parent.get(at)'],
    fig: { kind: 'parents', chain },
    map: {
      nodes: Object.fromEntries(chain.map((n) => [n, n === HOME ? 'hot' : 'done'])),
      edges: Object.fromEntries(chain.slice(1).map((n, k) => [link(n, chain[k]), 'done'])),
      labels: Object.fromEntries(chain.map((n) => [n, num(dist.get(n))])),
    },
    ms: 5000,
  })
  return run
}

export const bucketOf = (key) => [...key].reduce((n, c) => n + c.charCodeAt(0), 0) % 8

function hashRun() {
  const key = link(HOME, '-1,1')
  const other = link(HOME, '0,2')
  const entries = [[key, '']]
  const sim = new Simulation()
  sim.closed = new Set([key])
  sim.plan()
  const map = { edges: { [key]: 'cut' }, nodes: { [HOME]: 'open', '-1,1': 'open' }, world: { closed: [key] } }
  return [
    {
      now: 'Close a road: both directions give the same key',
      block: 'link',
      hit: ['link ='],
      fig: { kind: 'key', a: HOME, b: '-1,1', key },
      map: { edges: { [key]: 'hot' }, nodes: { [HOME]: 'hot', '-1,1': 'hot' } },
      ms: 4500,
    },
    {
      now: 'The key goes into its bucket',
      block: 'search',
      hit: ['closed.has(road.key)'],
      fig: { kind: 'buckets', name: 'sim.closed', entries, look: key, found: true },
      map,
      ms: 4000,
    },
    {
      now: 'Is the next road closed? Its bucket is empty, so it is open',
      block: 'search',
      hit: ['closed.has(road.key)'],
      fig: { kind: 'buckets', name: 'sim.closed', entries, look: other, found: false },
      map: { ...map, edges: { ...map.edges, [other]: 'hot' } },
      ms: 4500,
    },
    {
      now: `The closed road is found and skipped, so ${sim.trip.station.name} is now quickest`,
      block: 'search',
      hit: ['closed.has(road.key)'],
      fig: { kind: 'buckets', name: 'sim.closed', entries, look: key, found: true },
      map: { ...map, graph: false, routes: true, camera: 'routes' },
      ms: 5000,
    },
  ]
}

export const forest = (d) => [...d.parents].map(([id, parent]) => ({ id, parent, size: d.sizes.get(id) }))

export function traceUnions(pairs) {
  const d = new DisjointSet(['Grid', ...stations.map((s) => s.id)])
  const frames = [{ type: 'start', nodes: forest(d) }]
  d.observe = (type, x) => frames.push({ type, ...x, nodes: forest(d), sizes: [d.sizes.get(x.x), d.sizes.get(x.y)] })
  for (const [a, b] of pairs) d.union(a, b)
  d.observe = null
  return { d, frames }
}

function dsuRun() {
  const { frames } = traceUnions(feeders)
  const run = [
    { now: 'Six separate groups', block: 'power', hit: ['new DisjointSet'], fig: { kind: 'forest', nodes: frames[0].nodes }, ms: 2500 },
  ]
  frames.forEach((f, i) => {
    if (f.type !== 'attached') return
    const { a, b } = frames[i - 1]
    run.push({
      now: `A power line joins ${nameOf(a)} and ${nameOf(b)}`,
      block: 'union',
      hit: ['this.parents.set(y, x)', 'this.sizes.set(x'],
      fig: { kind: 'forest', nodes: f.nodes, hot: [f.child, f.root] },
      ms: 2200,
    })
  })
  run.push({
    now: 'Cut Grid to West End: two stations lose their link to Grid',
    block: 'power',
    hit: ['const online', 's.online = online'],
    fig: { kind: 'forest', nodes: forest(traceUnions(feeders.slice(1)).d), hot: ['west', 'park'], dead: ['west', 'park'] },
    map: { world: { cuts: [link('Grid', 'west')] } },
    ms: 6000,
  })
  return run
}

export const stationState = (sim, id) => {
  const s = sim.stations.find((x) => x.id === id)
  return {
    time: sim.time,
    ports: s.ports.map((c) => c && { id: c.id, left: c.end - sim.time }),
    line: [...s.queue.data].map(([slot, car]) => ({ slot, id: car, need: sim.vehicles.get(car).duration })),
    head: s.queue.head,
    tail: s.queue.tail,
  }
}

function queueRun() {
  const sim = new Simulation()
  sim.demand = false
  return [
    [0, 'EV-06 is at the front, EV-07 is behind it', null, 'queue', ['this.data.set(this.tail++, id)']],
    [5, 'Minute 5: a port is free, and EV-06 takes it', 'EV-06', 'queue', ['this.data.get(this.head)', 'this.data.delete(this.head++)']],
    [6, 'Minute 6: EV-07 is next', 'EV-07', 'serve', ['s.queue.dequeue()', 's.ports[car.port] = car']],
    [7, 'Minute 7: nobody is waiting, so the port stays free', null, 'serve', ['while (s.queue.size']],
  ].map(([until, now, moved, block, hit]) => {
    if (until) {
      sim.until = until
      sim.running = true
      sim.step(1e6)
    }
    return { now, block, hit, fig: { kind: 'queue', ...stationState(sim, 'west'), moved }, map: { world: { run: true, until } }, ms: 4500 }
  })
}

// The same operations as Simulation.estimate(), with the heap kept for display.
export function traceForecast(sim, id, drive) {
  const s = sim.stations.find((x) => x.id === id)
  const heap = new MinHeap()
  for (const car of s.ports) heap.push(car ? car.end : sim.time, car?.id)
  const frames = [{ items: heapItems(heap) }]
  for (const car of s.queue.values()) {
    const start = heap.pop().key
    const need = sim.vehicles.get(car).duration
    heap.push(start + need, car)
    frames.push({ items: heapItems(heap), car, start, need, end: start + need })
  }
  return { frames, first: heap.peek().key, wait: Math.max(0, heap.peek().key - sim.time - drive) }
}

function forecastRun() {
  const sim = new Simulation()
  const drive = sim.options.find((o) => o.station.id === 'west').minutes
  const { frames, first, wait } = traceForecast(sim, 'west', drive)
  const line = stationState(sim, 'west').line
  const fig = (f, i) => ({
    kind: 'forecast',
    items: f.items,
    line: line.slice(i),
    drive,
    hot: f.car ? f.items.findIndex((x) => x.value === f.car) : undefined,
  })
  return [
    { now: 'Copy the four port times into a heap', block: 'estimate', hit: ['of s.ports) times.push'], fig: fig(frames[0], 0), ms: 4500 },
    ...frames.slice(1).map((f, i) => ({
      now: `${f.car} takes the port free at ${f.start} and holds it until ${f.end}`,
      block: 'estimate',
      hit: ['of s.queue.values()', 'times.push(times.pop().key'],
      fig: fig(f, i + 1),
      ms: 4500,
    })),
    {
      now: `EV-01 gets the next port: free at ${first}, arrives at ${num(drive)}`,
      block: 'estimate',
      hit: ['Math.max(0, times.peek().key'],
      fig: { ...fig(frames.at(-1), line.length), hot: 0, wait },
      ms: 5500,
    },
  ]
}

const lane = (o) => ({ id: o.station.id, name: o.station.name, km: o.km, minutes: o.minutes, wait: o.wait, charge: o.charge, total: o.total, color: o.color, rank: o.rank })

function rankRun() {
  const sorted = new Simulation().options.map(lane)
  const raw = stations.map((s) => ({ ...sorted.find((o) => o.id === s.id), rank: null, color: null }))
  return [
    { now: 'Five stations, not scored yet', hit: ['if (!station.online'], fig: { kind: 'lanes', rows: raw, plain: true }, ms: 3000 },
    { now: 'Add up drive, wait and charge', hit: ['const wait =', 'const charge =', 'this.options.push'], fig: { kind: 'lanes', rows: raw }, ms: 5500 },
    { now: `Sort by total: ${sorted[0].name} is first`, hit: ['this.options.sort'], fig: { kind: 'lanes', rows: sorted, hot: sorted[0].id }, map: { routes: true }, ms: 6500 },
  ].map((f) => ({ ...f, block: 'plan' }))
}

function eventRun() {
  const pop = ['advance(this.events.peek().key)', 'this.handle(this.events.pop().value)']
  return [
    [0, 'The trip starts: EV-01 is due at minute 8', ['this.events.push(car.end'], 'schedule'],
    [4, 'Jump from event to event while EV-01 drives', pop, 'step'],
    [8, 'More charges end before EV-01 arrives at minute 8', pop, 'step'],
    [19.8, 'EV-01 charges until minute 19.75, just as predicted', pop, 'step'],
  ].map(([until, now, hit, block]) => ({
    now,
    hit,
    block,
    fig: { kind: 'events' },
    map: { camera: until < 19 ? 'routes' : 'station:river', routes: until < 19, world: { trip: true, until } },
    ms: 3200,
  }))
}

// The finished trip supplies the samples for the segment tree chapter.
export function recordedTrip() {
  const sim = new Simulation()
  sim.demand = false
  sim.start()
  sim.step(1e6)
  return sim
}
export const treeState = (t) => ({ n: t.n, sum: [...t.sum], max: [...t.max] })
export function traceQuery(tree, start, end) {
  const used = []
  tree.observe = (type, d) => used.push(d)
  const result = tree.query(start, end)
  tree.observe = null
  return { used, result }
}
export const FIRST = 5
export function sampleTree() {
  const sim = recordedTrip()
  const tree = new SegmentTree(8)
  const samples = Array.from({ length: 8 }, (_, i) => Math.round(sim.load.sum[sim.load.n + FIRST + i]))
  return { sim, tree, samples }
}

function treeRun() {
  const { tree, samples } = sampleTree()
  const kw = (n) => Math.round(n).toLocaleString('en-US')
  const run = samples.map((v, i) => {
    const trail = []
    tree.observe = (type, d) => trail.push(d.i)
    tree.set(i, v)
    tree.observe = null
    return {
      now: `Minute ${FIRST + i}: ${kw(v)} kW goes in, and its parents update`,
      block: 'set',
      hit: ['this.sum[i] = this.max[i] = value', 'this.sum[i] = this.sum[2 * i]', 'this.max[i] = Math.max('],
      fig: { kind: 'tree', ...treeState(tree), hot: [tree.n + i], trail },
      ms: i ? 1100 : 2600,
    }
  })
  const range = [1, 7]
  const { used, result } = traceQuery(tree, ...range)
  const ask = `Minutes ${FIRST + range[0]} to ${FIRST + range[1] - 1}`
  used.forEach((u, k) =>
    run.push({
      now: `${ask}: sum so far ${kw(u.sum)}`,
      block: 'query',
      hit: ['sum += this.sum[i]', 'peak = Math.max'],
      fig: { kind: 'tree', ...treeState(tree), range, used: used.slice(0, k + 1).map((x) => x.i), hot: [u.i] },
      ms: 1700,
    }),
  )
  run.push({
    now: `${used.length} boxes answer it: ${num(result.sum / 60, 1)} kWh, peak ${kw(result.peak)} kW`,
    block: 'query',
    hit: ['return { sum, peak }'],
    fig: { kind: 'tree', ...treeState(tree), range, used: used.map((x) => x.i) },
    ms: 5000,
  })
  return run
}

const pairOfStations = () => [
  { fig: { kind: 'lanes', rows: new Simulation().options.map(lane).filter((r) => ['west', 'river'].includes(r.id)), hot: 'river' }, ms: 12000 },
]
const routesMap = { camera: 'routes', routes: true, world: {} }

export const chapters = [
  {
    id: 'question',
    short: 'The question',
    title: 'Which charger is quickest?',
    say: 'EV-01 has 32% battery and needs 80%. West End is the closest charger, but cars are already waiting there. Riverside is almost twice as far, yet the car is ready to leave sooner. Voltway works that out with ten ideas from data structures and algorithms. Here is each one, running live.',
    run: pairOfStations,
    map: routesMap,
  },
  {
    id: 'graph',
    short: 'Graph',
    title: 'Weighted graph',
    ask: 'How does the app know the city?',
    mean: 'Points joined by lines, where each line has a number. Here junctions are the points, roads are the lines, and the number is the minutes to drive.',
    how: 'Each junction keeps a list of the roads leaving it. This is an adjacency list, and it stores only the roads that exist.',
    where: 'The route search reads `roads` at every junction it reaches, and the car drives along it.',
    cost: ['O(V + E)', 'to store the city'],
    run: graphRun,
    map: { camera: 'graph', graph: true },
  },
  {
    id: 'heap',
    short: 'Min-heap',
    title: 'Binary min-heap',
    ask: 'How do you always get the smallest first?',
    mean: 'A tree where a parent is never larger than its children, so the smallest value is always on top.',
    how: 'A new value goes in at the end and climbs while it is smaller than its parent. After a pop, the last value moves to the top and sinks into place.',
    where: 'One `MinHeap` class picks the next junction in `shortestPaths()`, the next free port in `estimate()` and the next event in `step()`.',
    cost: ['O(log n)', 'to push or pop'],
    run: heapRun,
    map: { camera: 'station:west', graph: false, world: {} },
  },
  {
    id: 'dijkstra',
    short: 'Dijkstra',
    title: "Dijkstra's algorithm",
    ask: 'What is the quickest drive to every charger?',
    mean: 'It finds the quickest way from one place to every other place, spreading out from the start.',
    how: 'Take the closest unfinished junction from the heap, mark it final, and update its neighbours. On the map, blue is found, yellow is being checked and green is final.',
    where: '`plan()` runs `shortestPaths()` once and reads all five coloured routes from it.',
    cost: ['O((V + E) log V)', 'for the full search'],
    run: dijkstraRun,
    map: { camera: 'graph', graph: true },
  },
  {
    id: 'hash',
    short: 'Hash map',
    title: 'Hash map and set',
    ask: 'Is this road closed? Which car is this?',
    mean: 'A way to find something by its key without searching. A map gives back a value, a set only answers yes or no.',
    how: 'The key is turned into a bucket number, and the lookup goes straight to that bucket.',
    where: '`closed` and `cuts` are sets of blocked roads and power lines. `vehicles` is a map from an ID like EV-06 to its record.',
    cost: ['O(1)', 'expected for each lookup'],
    run: hashRun,
    map: { camera: 'graph', graph: true },
  },
  {
    id: 'dsu',
    short: 'Disjoint set',
    title: 'Disjoint set union',
    ask: 'Which stations still have power?',
    mean: 'It keeps track of groups. Two members are connected if they lead to the same root.',
    how: 'Each power line joins two groups, with the smaller one going under the larger. It cannot split a group, so after a cut it is built again.',
    where: '`power()` turns off every station whose root is not Grid, and `plan()` skips those stations.',
    cost: ['O(α(n))', 'per find or union, almost constant'],
    run: dsuRun,
    map: { camera: 'city', power: true, graph: false, world: {} },
  },
  {
    id: 'queue',
    short: 'Queue',
    title: 'FIFO queue',
    ask: 'Who charges next?',
    mean: 'A waiting line. First in, first out, so nobody can skip ahead.',
    how: 'Cars join at the tail and leave from the head. Only those two numbers move, so no car is ever shifted along.',
    where: 'Every station has its own `Queue`. `arrive()` adds a car, and `serve()` takes the front one when a port is free.',
    cost: ['O(1)', 'expected to join or leave'],
    run: queueRun,
    map: { camera: 'station:west', graph: false },
  },
  {
    id: 'forecast',
    short: 'Forecast',
    title: 'Queue and heap together',
    ask: 'How long will I wait when I get there?',
    mean: 'The queue knows who goes next. The heap knows which port is free next. Together they predict the wait.',
    how: 'Give each waiting car the earliest port and put back the time it will finish. The top of the heap is then the port for EV-01.',
    where: '`estimate()` runs for every station. The amber part of each bar on the time board is its answer.',
    cost: ['O((P + q) log P)', 'for P ports and q waiting cars'],
    run: forecastRun,
    map: { camera: 'station:west', graph: false, world: {} },
  },
  {
    id: 'rank',
    short: 'Ranking',
    title: 'Scoring and sorting',
    ask: 'Which station is best overall?',
    mean: 'Give every option a score, then put them in order. The best one comes first.',
    how: 'The score is minutes of driving, plus waiting, plus charging to 80%. Stations without power or out of range are removed first.',
    where: '`plan()` sorts the stations. The time board and the colours on the map show its order.',
    cost: ['O(S log S)', 'to sort S stations'],
    run: rankRun,
    map: { ...routesMap, graph: false, routes: false },
  },
  {
    id: 'events',
    short: 'Events',
    title: 'Event calendar',
    ask: 'What happens next?',
    mean: 'A list of future moments, kept in a min-heap by time. The top is always the next thing to happen.',
    how: 'Jump the clock to the earliest event, handle it, and add any new events it causes. Nothing is missed, even at 10× speed.',
    where: '`step()` runs this loop for every trip. `schedule()` adds the end of each charge.',
    cost: ['O(log n)', 'to add or remove an event'],
    run: eventRun,
    map: { graph: false },
  },
  {
    id: 'tree',
    short: 'Segment tree',
    title: 'Segment tree',
    ask: 'How much power, and when was the peak?',
    mean: 'A tree over time that answers questions about any range. Each box holds the sum and the maximum of the two below it.',
    how: 'A new minute updates only the boxes above it. A question about a range takes the few boxes that fit inside it.',
    where: '`stats()` asks it for the energy and peak demand shown in Analytics.',
    cost: ['O(log M)', 'per update or question'],
    run: treeRun,
    map: { camera: 'city', graph: false, world: { trip: true, until: 19.8 } },
  },
  {
    id: 'recap',
    short: 'Recap',
    title: 'The whole trip',
    say: 'All ten ideas work behind a single trip. Choose one to see it again, or go back to the city and try it yourself.',
    run: () => [{ fig: { kind: 'recap' }, ms: Infinity }],
    map: routesMap,
  },
]

export const concepts = chapters.filter((c) => c.mean)
const cache = new Map()
export function framesOf(chapter) {
  if (!cache.has(chapter.id)) cache.set(chapter.id, chapter.run().map((f) => ({ ...f, map: { ...chapter.map, ...f.map } })))
  return cache.get(chapter.id)
}
// Hold the last frame until there has been time to read the whole screen.
export function holdOf(chapter) {
  const text = [chapter.say, chapter.mean, chapter.how, chapter.where].join(' ')
  const run = framesOf(chapter).slice(0, -1).reduce((n, f) => n + f.ms, 0)
  return Math.max(framesOf(chapter).at(-1).ms, text.length * 55 - run)
}
