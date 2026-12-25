import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CarFront, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react'
import { bay, roads } from '../network'
import { Simulation } from '../simulation'
import networkSource from '../network.js?raw'
import structuresSource from '../structures.js?raw'
import simulationSource from '../simulation.js?raw'
import { chapters, framesOf, heapItems, holdOf } from './chapters'
import { excerpt } from './source'
import { Figure } from './figures'
import './demo.css'

const files = { 'network.js': networkSource, 'structures.js': structuresSource, 'simulation.js': simulationSource }
const allEdges = [...new Set([...roads.values()].flat().map((r) => r.key))]

export function demoFromHash() {
  const [name, chapter] = location.hash.slice(1).split('/')
  return name === 'demo' ? Math.max(0, chapters.findIndex((c) => c.id === chapter)) : null
}

function buildWorld({ closed = [], cuts = [], policy = 'Smart', battery = 32, origin = '-1,2', trip }) {
  const sim = new Simulation()
  Object.assign(sim, { demand: false, light: 'Evening', policy, battery, origin, closed: new Set(closed), cuts: new Set(cuts) })
  sim.power()
  sim.plan()
  if (trip) sim.start()
  sim.running = false
  return sim
}

const words = /(\/\/.*$)|('[^']*')|\b(const|let|while|for|of|if|else|return|continue|break|new|this|export|function|class)\b/g
function Line({ text }) {
  const out = []
  let last = 0
  for (const m of text.matchAll(words)) {
    out.push(text.slice(last, m.index))
    out.push(
      <span key={m.index} className={m[1] ? 'comment' : m[2] ? 'string' : 'word'}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  return [...out, text.slice(last) || ' ']
}

function Code({ block, hit }) {
  const box = useRef()
  const { file, lines } = useMemo(() => excerpt(files, block), [block])
  useLayoutEffect(() => {
    const el = box.current
    const on = el.querySelectorAll('.hit')
    if (!on.length) return
    const first = on[0].offsetTop,
      end = on[on.length - 1].offsetTop + on[0].offsetHeight
    if (first < el.scrollTop || end > el.scrollTop + el.clientHeight)
      el.scrollTo({ top: Math.min(first - 8, end - el.clientHeight + 24), behavior: 'smooth' })
  }, [block, hit])
  return (
    <div className="code">
      <div className="filename">src/{file}</div>
      <pre ref={box} tabIndex={0} aria-label={'Source from ' + file}>
        {lines.map((l) => (
          <div key={l.n} className={hit?.some((h) => l.text.includes(h)) ? 'hit' : ''}>
            <i>{l.n}</i>
            <code>
              <Line text={l.text} />
            </code>
          </div>
        ))}
      </pre>
    </div>
  )
}

function Overlay({ view }) {
  const { nodes = {}, edges = {}, labels = {}, weights = {}, graph } = view
  const keys = graph ? [...new Set([...allEdges, ...Object.keys(edges)])] : Object.keys(edges)
  const ids = graph ? [...roads.keys()] : Object.keys(nodes)
  return (
    <>
      <svg className="roads">
        {keys.map((key) => (
          <line key={key} data-edge={key} className={edges[key] || ''} />
        ))}
      </svg>
      {ids.map((id) => (
        <div className="anchor" data-at={id} key={id}>
          <span className={'spot ' + (nodes[id] || '') + (labels[id] ? ' labelled' : '')}>{labels[id]}</span>
        </div>
      ))}
      {Object.entries(weights).map(([key, text]) => (
        <div className="anchor" data-at={key} key={'w' + key}>
          <span className="weight">{text}</span>
        </div>
      ))}
    </>
  )
}

const Say = ({ text }) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))

export function Demo({ simRef, map, host, refresh, exit, onView }) {
  // One stop per idea. `at` is only the position inside its live run.
  const [{ index, at }, setPlace] = useState(() => ({ index: demoFromHash() ?? 0, at: 0 }))
  const [playing, setPlaying] = useState(true)
  const chapter = chapters[index]
  const frames = framesOf(chapter)
  const frame = frames[at]
  const applied = useRef({})
  const ended = at === frames.length - 1
  const last = index === chapters.length - 1

  const world = ({ until = 0, ...rest } = {}) => {
    const key = JSON.stringify(rest)
    let sim = simRef.current
    if (applied.current.key !== key || applied.current.sim !== sim || until < sim.time - 1e-6) {
      sim = simRef.current = buildWorld(rest)
      applied.current = { key, sim }
    }
    if (until > sim.time && sim.phase !== 'done') {
      const span = until - sim.time
      sim.until = until
      sim.speed = span / (Math.min(4, Math.max(1.6, span * 0.9)) * sim.speedFactor)
      sim.running = true
    }
    refresh()
  }

  // Put the city in the state this frame describes. Going back rebuilds it.
  useLayoutEffect(() => {
    world(frame.map.world)
    onView(frame.map)
    map.showRoutes(!!frame.map.routes)
  }, [frame])
  useLayoutEffect(() => {
    history.replaceState(null, '', '#demo/' + chapter.id)
  }, [chapter])
  const camera = frame.map.camera || 'routes'
  useLayoutEffect(() => {
    const [kind, id] = camera.split(':')
    if (kind === 'graph') map.pickStart()
    if (kind === 'routes') map.fit(simRef.current.trip)
    if (kind === 'city') map.reset()
    if (kind === 'station') map.fly(...bay(simRef.current.stations.find((s) => s.id === id)), 2)
  }, [camera, chapter])

  const go = (to) => {
    const next = typeof to === 'number' ? to : chapters.findIndex((c) => c.id === to)
    if (!chapters[next]) return
    setPlace({ index: next, at: 0 })
    setPlaying(true)
  }
  useEffect(() => {
    if (!playing || (last && ended)) return
    // Let the city reach this frame's moment before moving on.
    const onward = () => {
      if (simRef.current.running) id = setTimeout(onward, 200)
      else if (ended) go(index + 1)
      else setPlace({ index, at: at + 1 })
    }
    let id = setTimeout(onward, ended ? holdOf(chapter) : frame.ms)
    return () => clearTimeout(id)
  }, [playing, frame])
  const keys = useRef()
  keys.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Escape') return exit()
    if (e.key === 'ArrowRight') go(index + 1)
    else if (e.key === 'ArrowLeft') go(index - 1)
    else if (e.key === ' ' && !e.target.closest?.('button')) setPlaying((p) => !p)
    else return
    e.preventDefault()
  }
  useEffect(() => {
    const fn = (e) => keys.current(e)
    addEventListener('keydown', fn)
    return () => removeEventListener('keydown', fn)
  }, [])

  const sim = simRef.current
  const events = frame.fig.kind === 'events' ? heapItems(sim.events) : null
  return (
    <>
      {createPortal(<Overlay view={frame.map} />, host)}
      <nav className="tour" aria-label="Demo chapters">
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id} className={i < index ? 'past' : i === index ? 'here' : ''}>
              <button onClick={() => go(i)} aria-current={i === index ? 'step' : undefined} title={c.title}>
                <span className="stopmark">{i === index && <CarFront />}</span>
                <span className="stopname">{c.short}</span>
              </button>
            </li>
          ))}
        </ol>
        <button className="exit" onClick={exit}>
          <X /> <span>Exit demo</span>
        </button>
      </nav>
      <section className="stage" aria-label={chapter.title}>
        <div className="stagehead sign">
          <h2>{chapter.title}</h2>
          {chapter.ask && <p>{chapter.ask}</p>}
        </div>
        <div className="lesson" key={chapter.id}>
          {chapter.say && <p className="say">{chapter.say}</p>}
          {chapter.mean && (
            <div className="part">
              <h3>What it means</h3>
              <p>
                <Say text={chapter.mean} />
              </p>
            </div>
          )}
          {chapter.how && (
            <div className="part">
              <h3>How it works</h3>
              <p>
                <Say text={chapter.how} />
              </p>
            </div>
          )}
          {frame.now && <p className="now-line">{frame.now}</p>}
          <div className="figure">
            <Figure fig={frame.fig} go={go} sim={sim} events={events} />
          </div>
          {frame.block && <Code block={frame.block} hit={frame.hit} />}
          {chapter.where && (
            <div className="part where">
              <h3>Where Voltway uses it</h3>
              <p>
                <Say text={chapter.where} /> Cost: <code>{chapter.cost[0]}</code> {chapter.cost[1]}.
              </p>
            </div>
          )}
        </div>
        <div className="transport">
          <button onClick={() => go(index - 1)} disabled={!index} aria-label="Previous idea" title="Previous idea (left arrow)">
            <ChevronLeft />
          </button>
          <button className="play" onClick={() => setPlaying(!playing)} disabled={last}>
            {playing && !last ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            {playing && !last ? 'Pause' : 'Play'}
          </button>
          {frames.length > 1 && (
            <button onClick={() => go(index)} aria-label="Run it again" title="Run it again">
              <RotateCcw />
            </button>
          )}
          <button className="onward" onClick={last ? exit : () => go(index + 1)} title={last ? undefined : 'Next idea (right arrow)'}>
            <span>{last ? 'Explore the city' : 'Next: ' + chapters[index + 1].short}</span>
            {!last && <ChevronRight />}
          </button>
        </div>
      </section>
    </>
  )
}
