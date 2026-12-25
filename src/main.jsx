import React, { useState, useReducer, useRef, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Box,
  CarFront,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock3,
  GraduationCap,
  Layers,
  LocateFixed,
  Map as MapIcon,
  Minus,
  MoonStar,
  Network,
  Pause,
  Play,
  PlugZap,
  Plus,
  RotateCcw,
  Settings2,
  Sun,
  X,
  Zap,
} from 'lucide-react'
import { Simulation, clock, lightHours, free, status } from './simulation'
import { origins, link, feeders, bay } from './network'
import { createMap } from './view'
import { Lanes, LaneKey, Plate, durationText } from './ui'
import { Demo, demoFromHash } from './demo/Demo'
import { concepts } from './demo/chapters'
import '@fontsource-variable/overpass/wght.css'
import '@fontsource-variable/overpass-mono/wght.css'
import './style.css'

const phaseNames = {
  ready: 'Ready to leave',
  driving: 'Driving',
  waiting: 'In the queue',
  charging: 'Charging',
  done: 'Trip complete',
}
const pages = [
  ['Trip', Box],
  ['Network', Network],
  ['Analytics', BarChart3],
]

function IconButton({ icon: Icon, label, onClick, children, ...props }) {
  return (
    <button className="icon" title={label} aria-label={label} onClick={onClick} {...props}>
      {Icon ? <Icon /> : children}
    </button>
  )
}
function Switch({ value, onChange, label }) {
  return (
    <button role="switch" aria-checked={value} aria-label={label} onClick={onChange} className="switch">
      <span />
    </button>
  )
}
// Opens the demo chapter that explains the feature beside it.
function Learn({ id, learn, children }) {
  return (
    <button className="learn" onClick={() => learn(id)}>
      <GraduationCap />
      {children}
    </button>
  )
}

function DestinationSign({ sim }) {
  const trip = sim.trip
  if (!trip)
    return (
      <div className="sign destination-sign">
        <h2>No open route</h2>
        <p>Reopen a road, restore power or raise the battery.</p>
      </div>
    )
  const [a, b = trip.station.node] = trip.nodes
  const [dx, dz] = b.split(',').map((n, i) => n - a.split(',')[i])
  const position = [...trip.station.queue.values()].indexOf('EV-01') + 1
  const line = {
    ready: `80% in ${durationText(trip.total)}`,
    driving: `Arriving in ${durationText(Math.max(0, trip.minutes - (sim.time - sim.departure)))}`,
    waiting: `Number ${position} in the queue`,
    charging: sim.car && `80% in ${durationText(Math.max(0, sim.car.end - sim.time))}`,
    done: `80% reached in ${durationText(sim.time - sim.departure)}`,
  }[sim.phase]
  return (
    <div className="sign destination-sign">
      <svg viewBox="0 0 24 24" style={{ transform: `rotate(${(Math.atan2(dx, -dz) * 180) / Math.PI}deg)` }} aria-hidden="true">
        <path d="M12 22V4M4.5 11 12 3.5 19.5 11" fill="none" stroke="currentColor" strokeWidth="3.4" />
      </svg>
      <div>
        <h2>{trip.station.name}</h2>
        <p>{line}</p>
      </div>
      <strong>
        {(sim.phase === 'driving' ? (1 - sim.progress) * trip.km : trip.km).toFixed(1)}
        <small>km</small>
      </strong>
    </div>
  )
}

function Planner({ sim, mutate, map, play, collapsed, collapse, pick, learn }) {
  const trip = sim.trip
  const ready = sim.phase === 'ready'
  const replan = (change) =>
    mutate(() => {
      Object.assign(sim, change)
      sim.plan()
      map.fit(sim.trip)
    })
  return (
    <aside className={'planner surface ' + (collapsed ? 'closed' : '')}>
      <DestinationSign sim={sim} />
      <button className="fold" onClick={collapse} aria-label={collapsed ? 'Expand planner' : 'Collapse planner'}>
        {collapsed ? <ChevronDown /> : <ChevronUp />}
      </button>
      {!collapsed && (
        <div className="content">
          <div className="carcard">
            <div>
              <Plate id="EV-01" className="big" />
              <span>{phaseNames[sim.phase]}</span>
            </div>
            <img alt="Blue electric sedan" src="/ev.webp" />
          </div>
          <div className="gauge">
            <div className="row">
              <label htmlFor="battery">Battery</label>
              <strong>{Math.round(sim.percent)}%</strong>
            </div>
            <div className="cell" style={{ '--level': sim.percent + '%' }}>
              <b />
              <i title="Target: 80%" />
              {ready && (
                <input
                  id="battery"
                  type="range"
                  aria-label="Starting battery"
                  min="1"
                  max="75"
                  value={sim.battery}
                  onChange={(e) => replan({ battery: Number(e.target.value) })}
                />
              )}
            </div>
          </div>
          <div className="fields">
            <label>
              <small>From</small>
              <select aria-label="Departure" disabled={!ready} value={sim.origin} onChange={(e) => replan({ origin: e.target.value })}>
                {Object.entries(origins).map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            {ready && (
              <button className="choose" onClick={pick} title="Pick the start on the map">
                <LocateFixed /> <span>Map</span>
              </button>
            )}
            <label>
              <small>Charge at</small>
              <select
                aria-label="Destination"
                disabled={!ready || !trip}
                value={trip?.station.id || ''}
                onChange={(e) =>
                  mutate(() => {
                    sim.plan(e.target.value)
                    map.fit(sim.trip)
                  })
                }
              >
                {!trip && <option value="">No route available</option>}
                {sim.options.map((o) => (
                  <option key={o.station.id} value={o.station.id}>
                    {o.station.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {ready && (
            <div className="row policy">
              <span>Best means</span>
              <span className="segmented">
                {[
                  ['Smart', 'Ready soonest'],
                  ['Nearest', 'Closest'],
                ].map(([p, label]) => (
                  <button key={p} aria-pressed={sim.policy === p} onClick={() => replan({ policy: p })}>
                    {label}
                  </button>
                ))}
              </span>
            </div>
          )}
          <button className="primary" disabled={!trip} onClick={play}>
            {sim.phase === 'done' ? <RotateCcw /> : sim.running ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            {sim.phase === 'done' ? 'Plan another trip' : ready ? 'Start trip' : sim.running ? 'Pause trip' : 'Resume trip'}
          </button>
          <Learn id="dijkstra" {...{ learn }}>
            How the route is found
          </Learn>
        </div>
      )}
    </aside>
  )
}

function Board({ sim, mutate, reset, play, open, toggleOpen, routeTo, learn }) {
  const ready = sim.phase === 'ready'
  const elapsed = ready ? null : sim.time - sim.departure
  const note = (r) => {
    if (ready) return r.rank === 1 ? durationText(r.total) : null
    if (r.id === sim.trip.station.id) return phaseNames[sim.phase]
    return sim.forecast(r)
  }
  const rows = sim.options.map((o) => ({ ...o, id: o.station.id, name: o.station.name }))
  const ranked = ready && sim.policy === 'Smart'
  return (
    <section className={'board surface' + (open ? '' : ' folded')} aria-label="Time to 80%">
      <div className="boardhead">
        <IconButton label="Reset trip" icon={RotateCcw} onClick={reset} />
        <IconButton label={sim.running ? 'Pause' : ready ? 'Start trip' : 'Resume'} onClick={play} disabled={!sim.trip || sim.phase === 'done'}>
          {sim.running ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </IconButton>
        <span className="clock">
          {sim.light === 'Evening' ? <MoonStar /> : <Sun />}
          {clock(sim.time, sim.light)}
        </span>
        <span className="segmented speeds">
          {[1, 2, 5, 10].map((n) => (
            <button key={n} aria-pressed={sim.speed === n} aria-label={n + ' times speed'} onClick={() => mutate(() => (sim.speed = n))}>
              {n}×
            </button>
          ))}
        </span>
        <LaneKey />
        <button className="fold" onClick={toggleOpen} aria-label={open ? 'Hide time board' : 'Show time board'}>
          {open ? <ChevronDown /> : <ChevronUp />}
        </button>
      </div>
      {open &&
        (rows.length ? (
          <>
            <Lanes rows={rows} selected={sim.trip?.station.id} elapsed={elapsed} onPick={ready ? routeTo : undefined} note={ranked ? undefined : ready ? (r) => durationText(r.total) : note} />
            <Learn id="rank" {...{ learn }}>
              How ranking works
            </Learn>
          </>
        ) : (
          <p>No station can be reached. Check the roads, the power lines and the battery.</p>
        ))}
    </section>
  )
}

function Station({ s, sim, mutate, toggle, focus, routeTo, learn }) {
  const choice = sim.options.find((o) => o.station === s)
  const line = feeders.find(([, id]) => id === s.id)
  const connected = !sim.cuts.has(link(...line))
  const ready = sim.phase === 'ready'
  return (
    <>
      <div className="details">
        <div className="row">
          <span className={'state ' + status(s)}>
            <i />
            {status(s)}
          </span>
          <span>{s.rate} kW per port</span>
        </div>
        <div className="ports">
          {s.ports.map((car, i) => (
            <div key={i}>
              <PlugZap className={car ? '' : 'green'} />
              {car ? <Plate id={car.id} /> : <strong>Free</strong>}
              <small>{!s.online ? 'Offline' : car ? Math.ceil(car.end - sim.time) + ' min' : 'Ready'}</small>
            </div>
          ))}
        </div>
        <div className="row">
          Waiting queue <strong>{s.queue.size}</strong>
        </div>
        {!!s.queue.size && (
          <div className="queue">
            {[...s.queue.values()].map((id) => (
              <Plate id={id} key={id} />
            ))}
          </div>
        )}
        <Learn id="queue" {...{ learn }}>
          How the line works
        </Learn>
        {s.online && ready && (
          <button
            className="secondary"
            disabled={s.queue.size >= 8}
            onClick={() =>
              mutate(() => {
                sim.arrive(s, 15)
                sim.plan()
              })
            }
          >
            <Plus />
            Add EV to station
          </button>
        )}
      </div>
      {ready && (
        <div className="row setting">
          Power line{' '}
          <Switch label="Power line" value={connected} onChange={() => toggle('cuts', link(...line))} />
        </div>
      )}
      {!s.online && connected && <p>The upstream power line is disconnected. Restore it in Network.</p>}
      {ready && choice && (
        <p>
          {durationText(choice.minutes)} driving, {durationText(choice.wait)} waiting and{' '}
          {durationText(choice.charge)} charging.
        </p>
      )}
      <div className="actions">
        <button className="secondary" onClick={() => focus(s)}>
          <LocateFixed />
          Locate
        </button>
        {choice && ready && (
          <button className="primary" onClick={() => routeTo(s.id)}>
            Route here
          </button>
        )}
      </div>
    </>
  )
}

function NetworkPanel({ sim, toggle, open, tab, setTab, learn }) {
  const ready = sim.phase === 'ready'
  const names = { Grid: 'Grid', ...Object.fromEntries(sim.stations.map((s) => [s.id, s.name])) }
  const roads = sim.segments
  return (
    <>
      <div className="tabs">
        {['Stations', 'Power grid', 'Roads'].map((t) => (
          <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Stations' ? (
        <>
          <p>Free ports and vehicles in line</p>
          {sim.stations.map((s) => (
            <button className="row stationrow" key={s.id} onClick={() => open(s.id)}>
              <span className={'badge ' + status(s)}>
                <Zap fill="currentColor" />
              </span>
              <div>
                <strong>{s.name}</strong>
                <small>{s.online ? s.queue.size + ' waiting' : 'Offline'}</small>
              </div>
              <strong>{free(s)}/4</strong>
              <ArrowRight />
            </button>
          ))}
        </>
      ) : (
        <>
          <p>
            {!ready
              ? 'Reset the trip to edit network connections.'
              : tab === 'Power grid'
                ? 'Switch a power line off to see which stations lose supply.'
                : 'Select a numbered road on the map or switch it off here to calculate a detour.'}
          </p>
          <Learn id={tab === 'Power grid' ? 'dsu' : 'hash'} {...{ learn }}>
            {tab === 'Power grid' ? 'How Voltway finds stations without power' : 'How a closed road is skipped'}
          </Learn>
          {tab === 'Power grid'
            ? feeders.map(([a, b]) => (
                <div key={b} className="row setting">
                  {names[a]} to {names[b]}
                  {ready && (
                    <Switch
                      label={'Line to ' + names[b]}
                      value={!sim.cuts.has(link(a, b))}
                      onChange={() => toggle('cuts', link(a, b))}
                    />
                  )}
                  {!ready && <span>{sim.cuts.has(link(a, b)) ? 'Off' : 'On'}</span>}
                </div>
              ))
            : roads.map((key, index) => (
                <div key={key} className="row setting">
                  <span className="roadnumber">{index + 1}</span>
                  <span style={{ marginRight: 'auto' }}>
                    {sim.closed.has(key) ? 'Closed road' : 'Route segment'}
                  </span>
                  {ready ? (
                    <Switch
                      label={'Road ' + key}
                      value={!sim.closed.has(key)}
                      onChange={() => toggle('closed', key)}
                    />
                  ) : sim.closed.has(key) ? (
                    'Closed'
                  ) : (
                    'Open'
                  )}
                </div>
              ))}
        </>
      )}
    </>
  )
}

function Analytics({ sim, learn }) {
  const [range, setRange] = useState(15)
  const { peak, energy } = sim.stats(range)
  const end = Math.floor(sim.time)
  const values = Array.from({ length: range }, (_, i) => {
    const index = (end - range + i + 1440) % 1440
    return sim.load.query(index, index + 1).sum
  })
  return (
    <>
      <div className="metrics">
        <div>
          <Activity />
          Live load<b>{sim.kw} kW</b>
        </div>
        <div>
          <Check />
          EVs served<b>{sim.served}</b>
        </div>
        <div>
          <Clock3 />
          Avg. wait<b>{(sim.totalWait / Math.max(1, sim.started)).toFixed(1)} min</b>
        </div>
        <div>
          <CarFront />
          In queue<b>{sim.stations.reduce((a, s) => a + s.queue.size, 0)}</b>
        </div>
      </div>
      <h3>Power demand</h3>
      <div className="tabs">
        {[5, 15, 30].map((n) => (
          <button key={n} className={range === n ? 'active' : ''} onClick={() => setRange(n)}>
            {n} min
          </button>
        ))}
      </div>
      <div className="chart">
        {values.map((v, i) => (
          <div
            key={i}
            title={Math.round(v) + ' kW'}
            style={{ height: (v / Math.max(peak, 1)) * 100 + '%' }}
          />
        ))}
        {!end && <span>Start a trip to record demand</span>}
      </div>
      <div className="row">
        <small>{clock(end - range, sim.light)}</small>
        <small>{clock(end, sim.light)}</small>
      </div>
      <div className="row setting">
        Peak demand<strong>{Math.round(peak)} kW</strong>
      </div>
      <div className="row setting">
        Energy delivered<strong>{energy.toFixed(1)} kWh</strong>
      </div>
      <p>
        Each bar is one completed minute. The peak and total come from one segment tree query.
      </p>
      <Learn id="tree" {...{ learn }}>
        How the segment tree answers
      </Learn>
    </>
  )
}

function Guide({ learn }) {
  return (
    <div className="guide">
      <h3>Around the city</h3>
      <p>
        Drag to pan, scroll or pinch to zoom, and right-drag to turn the view. Select a station to see its ports and
        waiting line.
      </p>
      <p>
        The blue car makes the real trip. See-through cars show how the other choices would have gone, without using any
        ports.
      </p>
      <h3>Ideas behind it</h3>
      <p>Choose one to see it running.</p>
      <ol className="ideas">
        {concepts.map((c) => (
          <li key={c.id}>
            <button onClick={() => learn(c.id)}>
              <strong>{c.title}</strong>
              <span>{c.ask}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

function App() {
  const ref = useRef(null)
  if (!ref.current) ref.current = new Simulation()
  const sim = ref.current
  const host = useRef(),
    view = useRef(),
    saved = useRef(null)
  const [, refresh] = useReducer((n) => n + 1, 0)
  const [panel, open] = useState('')
  const [demo, setDemo] = useState(() => demoFromHash() !== null)
  const [demoView, setDemoView] = useState({})
  const ready = sim.phase === 'ready'
  const picking = panel === 'Start'
  const [tab, setTab] = useState('Stations')
  const powerLayer = demo ? !!demoView.power : panel === 'Network' && tab === 'Power grid'
  const roadLayer = !demo && panel === 'Network' && tab === 'Roads'
  const [collapsed, collapse] = useState(false)
  const [board, showBoard] = useState(true)
  const [layers, showLayers] = useState(false)
  const [labels, showLabels] = useState(true)
  const [flat, setFlat] = useState(false)
  const [error, setError] = useState('')
  const inDemo = useRef(demo)
  inDemo.current = demo
  useLayoutEffect(() => {
    let map
    try {
      map = createMap(host.current, ref, refresh, setFlat)
      view.current = map
      refresh()
    } catch (err) {
      console.error(err)
      setError('The 3D city needs WebGL 2. Turn it on in your browser and reload.')
    }
    const escape = (e) => {
      if (e.key === 'Escape' && !inDemo.current) {
        if (host.current?.querySelector('[data-origin]')) map?.fit(ref.current.trip)
        open('')
        showLayers(false)
      }
    }
    window.addEventListener('keydown', escape)
    return () => {
      map?.destroy()
      window.removeEventListener('keydown', escape)
    }
  }, [])
  const map = view.current
  const side = !!panel && !picking && panel !== 'Network' && panel !== 'Analytics'
  // Frame the city in the part of the screen that no panel covers.
  useLayoutEffect(() => {
    view.current?.inset((width, height) => {
      if (demo) {
        if (width < 760) return { left: 0, right: 0, top: 56, bottom: height * 0.62 }
        return { left: 0, right: Math.min(760, Math.max(460, width * 0.45)) + 16, top: 72, bottom: 0 }
      }
      if (width < 760) return { left: 0, right: 0, top: 112, bottom: picking || collapsed ? 90 : 330 }
      if (picking) return { left: 20, right: 70, top: 120, bottom: 20 }
      return { left: 360, right: side ? 372 : 70, top: 76, bottom: board ? 220 : 70 }
    })
  }, [map, demo, board, side, picking, collapsed])
  const mutate = (fn) => {
    fn()
    refresh()
  }
  function reset() {
    const { light, battery, origin, policy, demand, follow, speed } = sim
    ref.current = Object.assign(new Simulation(), { light, battery, origin, policy, demand, follow, speed })
    ref.current.plan()
    map?.fit(ref.current.trip)
    open('')
    collapse(false)
    refresh()
  }
  function play() {
    if (sim.phase === 'done') return reset()
    mutate(() => {
      if (ready) {
        open('')
        sim.start()
        if (sim.follow && sim.speed <= 2) map.track()
      } else sim.running = !sim.running
    })
  }
  function learn(id) {
    saved.current = sim
    sim.running = false
    history.replaceState(null, '', '#demo/' + (id || 'question'))
    open('')
    showLayers(false)
    setDemo(true)
  }
  function leave() {
    ref.current = saved.current || new Simulation()
    saved.current = null
    history.replaceState(null, '', location.pathname)
    setDemo(false)
    setDemoView({})
    map.showRoutes(true)
    // The panels resize the free area first, then the camera frames the trip.
    requestAnimationFrame(() => map.fit(ref.current.trip))
    refresh()
  }
  function toggle(type, key) {
    const set = new Set(sim[type])
    if (set.has(key)) set.delete(key)
    else set.add(key)
    sim[type] = set
    sim.power()
    sim.plan()
    if (powerLayer) map.reset()
    else map.fit(sim.trip)
    refresh()
  }
  const selected = sim.stations.find((s) => s.id === panel)
  const routeTo = (id) =>
    mutate(() => {
      sim.plan(id)
      map.fit(sim.trip)
      if (selected) open('')
    })
  const focus = (s) => {
    open('')
    map.fly(...bay(s), 2.2)
  }
  const nav = selected ? 'Network' : panel === 'Network' || panel === 'Analytics' ? panel : 'Trip'
  const ranked = demo ? !!demoView.routes : !powerLayer && !roadLayer
  return (
    <main
      className={[demo && 'demo-mode', demoView.camera === 'graph' && 'graph-mode', picking && 'pick-mode', !demo && (panel === 'Network' || panel === 'Analytics') && 'page-mode', side && 'side-mode']
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="map"
        ref={host}
        onPointerDown={(e) => {
          if (e.target.tagName === 'CANVAS') {
            showLayers(false)
            if (!picking && panel !== 'Network' && panel !== 'Analytics') open('')
          }
        }}
      >
        {picking &&
          Object.entries(origins).map(([id, name]) => (
            <div className="anchor" data-origin={id} key={id}>
              <button
                title={name}
                aria-label={'Start at ' + name}
                className={'junction ' + (sim.origin === id ? 'selected' : '')}
                onClick={() =>
                  mutate(() => {
                    sim.origin = id
                    sim.plan()
                    map.fit(sim.trip)
                    open('')
                    collapse(false)
                  })
                }
              />
            </div>
          ))}
        {sim.stations.map((s) => {
          const option = sim.options.find((o) => o.station === s)
          const primary = sim.trip === option && !!option
          const details = ranked && option
          return (
            <div
              key={s.id}
              id={'pin-' + s.id}
              className={'anchor ' + (primary && ranked ? 'target' : '')}
              hidden={picking || (!demo && !labels && !powerLayer)}
            >
              <button
                className={'pin ' + status(s) + (details ? ' ranked' : '')}
                style={details ? { '--color': option.color } : undefined}
                onClick={() => !demo && open(s.id)}
                tabIndex={demo ? -1 : 0}
                aria-label={s.name + ' station'}
              >
                <span className="rank">{details ? option.rank : <Zap fill="currentColor" />}</span>
                <span className="label">
                  <strong>{s.name}</strong>
                  {details ? (
                    <small>
                      {ready
                        ? durationText(option.total)
                        : primary
                          ? phaseNames[sim.phase]
                          : sim.forecast(option)}
                    </small>
                  ) : (
                    !s.online && <small>No power</small>
                  )}
                </span>
              </button>
            </div>
          )
        })}
        {powerLayer && (
          <>
            <div className="power">
              {feeders.map(([a, b]) => (
                <div
                  key={b}
                  data-link={a + '|' + b}
                  className={sim.cuts.has(link(a, b)) ? 'cut' : sim.stations.find((s) => s.id === b).online ? 'on' : 'off'}
                />
              ))}
            </div>
            <div className="anchor" id="gridpin">
              <span className="carlabel">
                <Zap />
                Grid
              </span>
            </div>
          </>
        )}
        {roadLayer &&
          sim.segments.map((key, index) => (
            <div className="anchor" key={key} data-segment={key}>
              <button
                className={'roadnumber ' + (sim.closed.has(key) ? 'cut' : '')}
                disabled={sim.phase !== 'ready'}
                aria-label={'Toggle road ' + (index + 1)}
                onClick={() => toggle('closed', key)}
              >
                {index + 1}
              </button>
            </div>
          ))}
        <div id="carpin" className="anchor" hidden={sim.phase !== 'ready' && sim.phase !== 'driving'}>
          <Plate id="EV-01" className="carplate" />
        </div>
      </div>
      <header hidden={demo}>
        <div className="sign gantry">
          <div className="brand">
            <Zap fill="currentColor" />
            <h1>Voltway</h1>
          </div>
          <nav>
            {pages.map(([name, Icon]) => (
              <button
                key={name}
                aria-label={name}
                aria-current={nav === name ? 'page' : undefined}
                onClick={() => {
                  setTab('Stations')
                  open(name === 'Trip' ? '' : name)
                }}
              >
                <Icon />
                <span>{name}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="tools">
          <button className="demo-button" onClick={() => learn()}>
            <GraduationCap />
            <span>
              <span className="wide">Start </span>DSA demo
            </span>
          </button>
          <div className="surface">
            <IconButton label="Layers" icon={Layers} onClick={() => showLayers(!layers)} aria-expanded={layers} />
            <IconButton label="Guide" icon={CircleHelp} onClick={() => open('Guide')} />
            <IconButton label="Settings" icon={Settings2} onClick={() => open('Settings')} />
          </div>
          {layers && (
            <div className="popup surface">
              <div className="row">
                Light
                <select aria-label="Light" value={sim.light} onChange={(e) => mutate(() => (sim.light = e.target.value))}>
                  {Object.keys(lightHours).map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </div>
              <div className="row">
                Station labels
                <Switch label="Station labels" value={labels} onChange={() => showLabels(!labels)} />
              </div>
              <div className="row">
                View from above
                <Switch label="View from above" value={flat} onChange={() => map.tilt()} />
              </div>
            </div>
          )}
        </div>
      </header>
      {picking && (
        <div className="pickhint sign">
          Choose where the trip starts
          <IconButton
            icon={X}
            label="Cancel"
            onClick={() => {
              open('')
              map.fit(sim.trip)
            }}
          />
        </div>
      )}
      {!demo && (
        <>
          <Planner
            {...{ sim, mutate, map, play, collapsed, learn }}
            pick={() => {
              open('Start')
              showLayers(false)
              map.pickStart()
            }}
            collapse={() => collapse(!collapsed)}
          />
          <Board {...{ sim, mutate, reset, play, routeTo, learn }} open={board} toggleOpen={() => showBoard(!board)} />
        </>
      )}
      <div className="maptools">
        <IconButton label="Face north" className="surface icon compass" onClick={() => map.north()}>
          <span id="compass">
            <b />
            <i />
          </span>
        </IconButton>
        <div className="surface">
          <IconButton label="Zoom in" icon={Plus} onClick={() => map.zoom(1.27)} />
          <IconButton label="Zoom out" icon={Minus} onClick={() => map.zoom(1 / 1.27)} />
          <IconButton label="Follow EV-01" icon={LocateFixed} onClick={() => map.track()} />
          <IconButton label="Show the whole city" icon={MapIcon} onClick={() => map.reset()} />
        </div>
      </div>
      {!!panel && !picking && !demo && (
        <aside className={'panel surface' + (side ? '' : ' page')} key={panel}>
          <div className="row title">
            <h2>{selected?.name || panel}</h2>
            <IconButton label="Close" icon={X} onClick={() => open('')} />
          </div>
          <div className="content">
            {selected && <Station {...{ s: selected, sim, mutate, toggle, focus, routeTo, learn }} />}
            {panel === 'Network' && (
              <NetworkPanel
                {...{ sim, toggle, open, tab, learn }}
                setTab={(name) => {
                  setTab(name)
                  if (name === 'Power grid') map.reset()
                  if (name === 'Roads') map.fit(sim.trip)
                }}
              />
            )}
            {panel === 'Analytics' && <Analytics {...{ sim, learn }} />}
            {panel === 'Guide' && <Guide learn={learn} />}
            {panel === 'Settings' && (
              <>
                <div className="row setting">
                  Follow the car at 1× and 2×{' '}
                  <Switch
                    label="Automatic follow"
                    value={sim.follow}
                    onChange={() =>
                      mutate(() => {
                        sim.follow = !sim.follow
                        if (!ready) {
                          if (sim.follow) map.track()
                          else map.fit(sim.trip)
                        }
                      })
                    }
                  />
                </div>
                <div className="row setting">
                  Other cars keep arriving{' '}
                  <Switch label="Background EV arrivals" value={sim.demand} onChange={() => mutate(() => (sim.demand = !sim.demand))} />
                </div>
                <p>
                  A car can arrive every 90 simulated seconds during a trip. Turn this off to make the trip match its
                  prediction exactly.
                </p>
              </>
            )}
          </div>
        </aside>
      )}
      {demo && map && (
        <Demo simRef={ref} map={map} host={host.current} refresh={refresh} exit={leave} onView={setDemoView} />
      )}
      {error && (
        <div className="error">
          <p className="surface">{error}</p>
        </div>
      )}
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
