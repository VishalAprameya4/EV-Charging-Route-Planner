import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Simulation } from '../simulation.js'
import { feeders, roads, shortestPaths } from '../network.js'
import { blocks, excerpt } from './source.js'
import { chapters, concepts, framesOf, recordedTrip, traceForecast, traceQuery, traceSearch, traceUnions } from './chapters.js'

const files = Object.fromEntries(
  ['network.js', 'structures.js', 'simulation.js'].map((f) => [f, readFileSync(new URL('../' + f, import.meta.url), 'utf8')]),
)

test('every highlighted line exists in the source shown beside it', () => {
  for (const name of Object.keys(blocks)) assert.ok(excerpt(files, name).lines.length, name)
  for (const chapter of chapters)
    for (const [i, frame] of framesOf(chapter).entries()) {
      const where = `${chapter.id}/${i}`
      assert.ok(!/undefined|NaN|\[object/.test(frame.now ?? ''), where + ': ' + frame.now)
      if (!frame.block) continue
      const { lines } = excerpt(files, frame.block)
      assert.ok(frame.hit?.length, where)
      for (const hit of frame.hit) assert.ok(lines.some((l) => l.text.includes(hit)), `${where} cannot find ${hit}`)
    }
})

test('each of the ten ideas is one screen: meaning, live run, place in the app', () => {
  assert.equal(concepts.length, 10)
  const all = Object.values(files).join('')
  for (const c of concepts) {
    for (const part of ['mean', 'how', 'where', 'cost', 'ask']) assert.ok(c[part], c.id + ' ' + part)
    assert.ok(framesOf(c).length > 1 && framesOf(c).every((f) => f.now && f.block && f.fig), c.id)
    for (const [, name] of c.where.matchAll(/`(\w+)(?:\(\))?`/g)) assert.ok(all.includes(name), c.id + ' ' + name)
  }
})

test('the numbers quoted in the captions are the simulation results', () => {
  const sim = new Simulation()
  assert.equal(sim.trip.station.id, 'river')
  assert.equal(Math.floor(sim.trip.total * 100) / 100, 19.75)
  assert.equal(sim.trip.minutes, 8)
  assert.ok(Math.abs(recordedTrip().time - sim.trip.total) < 1e-9)
})

test('the recorded search is the search the planner runs', () => {
  for (const start of roads.keys()) {
    const { frames } = traceSearch(start)
    const last = frames.at(-1)
    const pathTo = shortestPaths(start, new Set(), false)
    assert.equal(last.done.size, 49)
    for (const s of new Simulation().stations) {
      const path = pathTo(s.node)
      assert.equal(last.dist.get(s.node), path.times.at(-1))
    }
  }
  const { frames } = traceSearch()
  assert.equal(frames.filter((f) => f.type === 'pop' || f.type === 'stale').length, 51)
  assert.equal(frames.filter((f) => f.type === 'try').length, 162)
})

test('the forecast, the power groups and the range query match the app', () => {
  const sim = new Simulation()
  for (const s of sim.stations)
    for (const drive of [0, 3.25, 9]) assert.equal(traceForecast(sim, s.id, drive).wait, sim.estimate(s, drive))

  for (let mask = 0; mask < 2 ** feeders.length; mask++) {
    sim.cuts = new Set(feeders.filter((_, i) => mask & (1 << i)).map(([a, b]) => [a, b].sort().join('|')))
    sim.power()
    const { d } = traceUnions(feeders.filter((_, i) => !(mask & (1 << i))))
    for (const s of sim.stations) assert.equal(d.find(s.id) === d.find('Grid'), s.online, s.id + ' ' + mask)
  }

  const { load } = recordedTrip()
  const { used, result } = traceQuery(load, 3, 17)
  const minutes = Array.from({ length: 14 }, (_, i) => load.sum[load.n + 3 + i])
  assert.ok(Math.abs(result.sum - minutes.reduce((a, b) => a + b)) < 1e-6)
  assert.equal(result.peak, Math.max(...minutes))
  assert.ok(used.length < minutes.length)
})
