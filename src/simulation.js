import { Queue, MinHeap, DisjointSet, SegmentTree } from './structures.js'
import { feeders, link, shortestPaths, stations } from './network.js'

const DAY = 1440
export const free = (s) => (s.online ? s.ports.filter((p) => !p).length : 0)
export const status = (s) => (!s.online ? 'offline' : free(s) ? 'available' : 'busy')
export const lightHours = { Morning: 9, Noon: 12, Sunset: 18, Evening: 19 }
export const clock = (minute, light = 'Sunset') => {
  const t = Math.floor(minute + lightHours[light] * 60)
  return (
    (Math.floor(t / 60) % 12 || 12) + ':' + String(t % 60).padStart(2, '0') + (t % DAY >= 720 ? ' PM' : ' AM')
  )
}

export class Simulation {
  time = 0
  speed = 1
  running = false
  phase = 'ready'
  policy = 'Smart'
  origin = '-1,2'
  battery = 32
  vehicles = new Map()
  events = new MinHeap()
  cuts = new Set()
  closed = new Set()
  stations = stations.map((s) => ({ ...s, ports: Array(4).fill(null), queue: new Queue(), online: true }))
  load = new SegmentTree(DAY)
  served = 0
  arrivals = 0
  demand = true
  follow = false
  light = 'Sunset'
  totalWait = 0
  started = 0
  energy = 0
  speedFactor = 0.4
  // The guided demo pauses the clock at a chosen minute.
  until = Infinity
  constructor() {
    this.power()
    for (const s of this.stations) {
      for (const duration of s.initial) this.arrive(s, duration)
    }
    this.events.push(3, { kind: 'arrival' })
    this.events.push(1, { kind: 'sample' })
    this.plan()
  }
  get segments() {
    const nodes = this.trip?.nodes || []
    return [...this.closed, ...nodes.slice(1).map((node, i) => link(nodes[i], node))]
  }
  get kw() {
    return this.stations.reduce((n, s) => n + (s.online ? (4 - free(s)) * s.rate : 0), 0)
  }
  get progress() {
    return this.phase === 'ready' ? 0 : Math.min(1, (this.time - this.departure) / this.trip.minutes)
  }
  get percent() {
    if (this.phase === 'ready') return this.battery
    if (this.phase === 'done') return 80
    const charged =
      this.phase === 'charging' ? ((this.time - this.car.start) * this.trip.station.rate) / 36 : 0
    return Math.min(80, this.battery - this.trip.km * 0.3 * this.progress + charged)
  }
  stats(minutes) {
    const end = Math.floor(this.time) % DAY
    const a = this.load.query(Math.max(0, end - minutes), end)
    const b = this.load.query(DAY - Math.max(0, minutes - end), DAY)
    return { energy: (a.sum + b.sum) / 60, peak: Math.max(a.peak, b.peak) }
  }
  power() {
    // Line removal can split a component, so rebuild from intact lines.
    this.grid = new DisjointSet(['Grid', ...this.stations.map((s) => s.id)])
    for (const [a, b] of feeders) {
      if (!this.cuts.has(link(a, b))) this.grid.union(a, b)
    }
    for (const s of this.stations) {
      const online = this.grid.find(s.id) === this.grid.find('Grid')
      if (online === s.online) continue
      s.online = online
      for (const car of s.ports) {
        if (!car) continue
        if (!online) car.remaining = car.end - this.time
        else this.schedule(s, car, car.remaining)
      }
    }
  }
  estimate(s, drive) {
    const times = new MinHeap()
    for (const car of s.ports) times.push(car ? car.end : this.time)
    for (const id of s.queue.values()) {
      times.push(times.pop().key + this.vehicles.get(id).duration)
    }
    return Math.max(0, times.peek().key - this.time - drive)
  }
  plan(selected) {
    const pathTo = shortestPaths(this.origin, this.closed, this.policy === 'Nearest')
    this.options = []
    for (const station of this.stations) {
      const path = pathTo(station.node)
      if (!station.online || !path || path.km * 0.3 > this.battery) continue
      const wait = this.estimate(station, path.minutes)
      // A 60 kWh pack, 0.18 kWh/km and constant port power up to 80%.
      const charge = ((80 - this.battery + path.km * 0.3) * 36) / station.rate
      this.options.push({ ...path, station, wait, charge, total: wait + path.minutes + charge })
    }
    this.options.sort((a, b) => (this.policy === 'Nearest' ? a.km - b.km : a.total - b.total))
    const palette = ['#00ac72', '#ffb51b', '#ff8b0a', '#f65a12', '#ec3048']
    this.options.forEach((option, i) => {
      option.rank = i + 1
      option.color = palette[Math.round((i * 4) / Math.max(1, this.options.length - 1))]
    })
    this.trip = this.options.find((o) => o.station.id === selected) || this.options[0]
  }
  // Ghosts are forecasts. Only EV-01 enters the event heap and consumes a port.
  forecast(option) {
    const elapsed = this.time - this.departure
    if (elapsed < option.minutes) return 'Driving'
    if (elapsed < option.minutes + option.wait) return 'Waiting'
    if (elapsed < option.total) return 'Charging'
    return 'Finished'
  }
  start() {
    if (!this.trip || this.phase !== 'ready') return
    this.phase = 'driving'
    this.departure = this.time
    this.running = true
    this.events.push(this.time + this.trip.minutes, { kind: 'user' })
  }
  schedule(s, car, duration) {
    car.end = this.time + duration
    this.events.push(car.end, { kind: 'complete', station: s, car })
  }
  serve(s) {
    while (s.queue.size && free(s)) {
      const car = this.vehicles.get(s.queue.dequeue())
      car.port = s.ports.indexOf(null)
      s.ports[car.port] = car
      car.start = this.time
      this.totalWait += this.time - car.arrival
      this.started++
      this.schedule(s, car, car.duration)
      if (car === this.car) this.phase = 'charging'
    }
  }
  arrive(s, duration, user = false) {
    const id = user ? 'EV-01' : 'EV-' + String(++this.arrivals + 1).padStart(2, '0')
    const car = { id, arrival: this.time, duration }
    if (user) {
      this.car = car
      this.phase = 'waiting'
    }
    this.vehicles.set(id, car)
    s.queue.enqueue(id)
    this.serve(s)
  }
  handle(event) {
    const { kind, station, car } = event
    if (kind === 'user') this.arrive(this.trip.station, this.trip.charge, true)
    if (kind === 'complete' && station.online && car.end === this.time && station.ports[car.port] === car) {
      station.ports[car.port] = null
      this.served++
      this.vehicles.delete(car.id)
      this.serve(station)
      if (car === this.car) {
        this.phase = 'done'
        this.running = false
      }
    }
    if (kind === 'arrival') {
      const active = this.stations.filter((s) => s.online)
      const s = active[(this.arrivals * 7 + 1) % active.length]
      if (this.demand && s && s.queue.size < 8) this.arrive(s, 9 + (this.arrivals % 12))
      this.events.push(this.time + 1.5, { kind })
    }
    if (kind === 'sample') {
      this.load.set((this.time - 1) % DAY, this.energy * 60)
      this.energy = 0
      this.events.push(this.time + 1, { kind })
    }
  }
  step(dt) {
    if (!this.running) return
    const target = Math.min(this.until, this.time + dt * this.speed * this.speedFactor)
    const advance = (t) => {
      this.energy += (this.kw * (t - this.time)) / 60
      this.time = t
    }
    while (this.events.peek()?.key <= target) {
      advance(this.events.peek().key)
      this.handle(this.events.pop().value)
      if (!this.running) return
    }
    advance(target)
    if (target === this.until) this.running = false
  }
}
