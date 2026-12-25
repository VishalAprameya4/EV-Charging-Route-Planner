import test from 'node:test'
import assert from 'node:assert/strict'
import { Simulation } from './simulation.js'
import { link, roads, origins } from './network.js'

test('each starting junction ranks five routes with cumulative edge times', () => {
  const sim = new Simulation()
  assert.equal(Object.keys(origins).length, 49)
  for (const start of roads.keys()) {
    assert.ok(origins[start])
    sim.origin = start
    sim.plan()
    assert.equal(sim.options.length, 5)
    assert.equal(sim.trip, sim.options[0])
    assert.equal(sim.trip.color, '#00ac72')
    assert.equal(sim.options.at(-1).color, '#ec3048')
    for (const [i, o] of sim.options.entries()) {
      assert.equal(o.rank, i + 1)
      if (i > 0) assert.ok(o.total >= sim.options[i - 1].total)
      assert.equal(o.nodes[0], start)
      assert.equal(o.nodes.at(-1), o.station.node)
      assert.equal(o.times[0], 0)
      for (let j = 1; j < o.nodes.length; j++) {
        const edge = roads.get(o.nodes[j - 1]).find((r) => r.to === o.nodes[j])
        assert.equal(o.times[j], o.times[j - 1] + edge.minutes)
      }
      assert.equal(o.minutes, o.times.at(-1) + 0.8)
    }
  }
})

test('each station is the fastest option from at least one named starting point', () => {
  const sim = new Simulation()
  const winners = new Set()
  for (const start of ['-1,2', '-2,1', '0,2', '0,-1', '2,0', '-2,-2']) {
    sim.origin = start
    sim.plan()
    assert.equal(sim.trip.total, Math.min(...sim.options.map((o) => o.total)))
    winners.add(sim.trip.station.id)
  }
  assert.deepEqual(winners, new Set(sim.stations.map((s) => s.id)))
})

test('ghost phases follow departure estimates without using real ports or events', () => {
  const sim = new Simulation()
  sim.demand = false
  const west = sim.options.find((o) => o.station.id === 'west')
  const initialVehicles = sim.vehicles.size
  sim.start()
  assert.equal(sim.forecast(west), 'Driving')
  sim.step(15)
  assert.equal(sim.forecast(west), 'Waiting')
  assert.equal(sim.vehicles.size + sim.served, initialVehicles)
  assert.equal(sim.events.items.filter((e) => e.value.kind === 'user').length, 1)
  sim.step(18)
  assert.equal(sim.forecast(west), 'Charging')
  assert.equal(west.station.ports.filter(Boolean).length, 3)
  assert.equal(sim.served + sim.vehicles.size, initialVehicles + 1)
})

test('smart routing accounts for queues and charging speed', () => {
  const sim = new Simulation()
  assert.equal(sim.trip.station.name, 'Riverside')
  assert.equal(sim.trip.wait, 0)
  sim.policy = 'Nearest'
  sim.plan()
  assert.equal(sim.trip.station.name, 'West End')
  sim.demand = false
  sim.start()
  sim.step(15)
  assert.equal(sim.phase, 'waiting')
  sim.step(100)
  assert.equal(sim.phase, 'done')
  assert.equal(sim.car.start - sim.car.arrival, sim.trip.wait)
  assert.equal(sim.time, sim.trip.total)
})

test('a detour excludes the blocked segment and restoration recovers the route', () => {
  const sim = new Simulation()
  const blocked = sim.segments[2]
  sim.closed.add(blocked)
  sim.plan()
  assert.ok(sim.trip)
  assert.ok(!sim.segments.slice(sim.closed.size).includes(blocked))
  sim.closed.clear()
  sim.plan()
  assert.equal(sim.segments[2], blocked)
})

test('disconnecting and restoring a feeder does not count completion events twice', () => {
  const sim = new Simulation()
  const online = sim.kw
  sim.cuts.add(link('Grid', 'west'))
  sim.power()
  assert.ok(sim.stations.filter((s) => !s.online).length === 2)
  sim.cuts.clear()
  sim.power()
  assert.equal(sim.kw, online)
  sim.start()
  sim.step(100)
  assert.equal(sim.phase, 'done')
  assert.equal(sim.served + sim.vehicles.size, sim.arrivals + 1)
})

test('a paused clock preserves the integrated load across a minute boundary', () => {
  const sim = new Simulation()
  const kw = sim.kw
  sim.start()
  sim.step(1.25)
  sim.running = false
  sim.step(5)
  assert.equal(sim.time, 0.5)
  sim.running = true
  sim.step(1.25)
  assert.deepEqual(sim.stats(5), { energy: kw / 60, peak: kw })
})
