import React, { useState, useReducer, useRef, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity,
  BarChart3,
  BookOpen,
  Box,
  CarFront,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock3,
  Layers,
  LocateFixed,
  MapPin,
  Minus,
  Network,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Route,
  Settings2,
  Sun,
  MoonStar,
  X,
  Zap,
  Info,
  PlugZap,
  ArrowRight,
  Map as MapIcon,
} from 'lucide-react'
import { Simulation, clock, lightHours, free, status } from './simulation'
import { origins, link, feeders, bay } from './network'
import { createMap } from './view'
import '@fontsource-variable/inter/index.css'
import './style.css'

const phaseNames = {
  ready: 'Route planner',
  driving: 'En route',
  waiting: 'In queue',
  charging: 'Charging',
  done: 'Trip complete',
}
const pages = [
  ['Simulation', Box],
  ['Network', Network],
  ['Analytics', BarChart3],
]
function durationText(minutes) {
  const totalSeconds = Math.round(minutes * 60)
  const whole = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (!seconds) return whole + ' min'
  if (!whole) return seconds + 's'
  return whole + 'm ' + String(seconds).padStart(2, '0') + 's'
}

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
function Planner({ sim, mutate, map, reset, open, collapsed, collapse, pick }) {
  const trip = sim.trip
  const ready = sim.phase === 'ready',
    done = sim.phase === 'done'
  const selectStation = (id) =>
    mutate(() => {
      sim.plan(id)
      map.fit(sim.trip)
    })
  const progress = {
    driving: sim.progress,
    charging: sim.percent / 80,
    done: 1,
    waiting: 0,
  }
  const waiting = sim.phase === 'waiting'
  const charging = sim.phase === 'charging'
  function play() {
    if (done) return reset()
    mutate(() => {
      if (ready) {
        open('')
        sim.start()
        if (sim.follow && sim.speed <= 2) map.track()
      } else sim.running = !sim.running
    })
  }
  return (
    <aside className={'planner surface ' + (collapsed ? 'closed' : '')}>
      <div className="row title">
        <h2>{phaseNames[sim.phase]}</h2>
        <IconButton
          icon={collapsed ? ChevronDown : ChevronUp}
          label={collapsed ? 'Expand planner' : 'Collapse planner'}
          onClick={collapse}
        />
      </div>
      {!collapsed && (
        <div className="content">
          <div className="carcard">
            <div>
              <span className="vehicle">EV-01</span>
              <div className="battery">
                <i>
                  <b style={{ width: sim.percent + '%' }} />
                </i>
                {Math.round(sim.percent)}%
              </div>
            </div>
            <img alt="Blue electric sedan" src="/ev.webp" />
          </div>
          <div className="endpoints">
            <div className="connector" />
            <div className="stop">
              <span className="origin" />
              <div>
                <small>From</small>
                {origins[sim.origin]}
              </div>
              {ready && (
                <>
                  <ChevronDown />
                  <select
                    aria-label="Departure"
                    value={sim.origin}
                    onChange={(e) =>
                      mutate(() => {
                        sim.origin = e.target.value
                        sim.plan()
                        map.fit(sim.trip)
                      })
                    }
                  >
                    {Object.entries(origins).map(([id, name]) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <button
                    className="choose"
                    onClick={pick}
                    title="Pick starting point on map"
                    aria-label="Pick starting point on map"
                  >
                    <LocateFixed /> <span>Pick on map</span>
                  </button>
                </>
              )}
            </div>
            <div className="stop">
              <MapPin className="destination" fill="currentColor" />
              <div>
                <small>To</small>
                {trip?.station.name || 'No route available'}
              </div>
              {ready && trip && (
                <>
                  <ChevronDown />
                  <select
                    aria-label="Destination"
                    value={trip.station.id}
                    onChange={(e) => selectStation(e.target.value)}
                  >
                    {sim.options.map((o) => (
                      <option key={o.station.id} value={o.station.id}>
                        {o.station.name} · {durationText(o.total)} total
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </div>
          {ready ? (
            <div className="row smart">
              <Route />
              <span>Smart routing</span>
              <IconButton icon={Info} label="How routing works" onClick={() => open('Routing')} />
              <Switch
                label="Smart routing"
                value={sim.policy === 'Smart'}
                onChange={() =>
                  mutate(() => {
                    sim.policy = sim.policy === 'Smart' ? 'Nearest' : 'Smart'
                    sim.plan()
                    map.fit(sim.trip)
                  })
                }
              />
            </div>
          ) : (
            <div className="progress">
              <div className="row">
                <span>
                  {waiting
                    ? 'Queue position'
                    : charging
                      ? 'To 80% charge'
                      : done
                        ? 'Total trip time'
                        : 'Distance left'}
                </span>
                <strong>
                  {waiting
                    ? '#' + ([...trip.station.queue.values()].indexOf('EV-01') + 1)
                    : charging
                      ? Math.ceil(sim.car.end - sim.time) + ' min'
                      : done
                        ? durationText(sim.time - sim.departure)
                        : ((1 - sim.progress) * trip.km).toFixed(1) + ' km'}
                </strong>
              </div>
              <div className="track">
                <b style={{ width: progress[sim.phase] * 100 + '%' }} />
              </div>
            </div>
          )}
          <div className="summary">
            <div>
              <small>Distance</small>
              <b>{trip ? trip.km.toFixed(1) + ' km' : '—'}</b>
            </div>
            <div>
              <small>Drive time</small>
              <b>{trip ? durationText(trip.minutes) : '—'}</b>
            </div>
            <div>
              <small>{ready ? 'Est. wait' : 'Wait time'}</small>
              <b>
                {trip
                  ? durationText(sim.car ? (sim.car.start ?? sim.time) - sim.car.arrival : trip.wait)
                  : '—'}
              </b>
            </div>
          </div>
          <button className="compare" onClick={() => open('Routing')} disabled={!trip}>
            <BarChart3 />
            Compare routes
            {trip && <b>{durationText(trip.total)} total</b>}
            <ArrowRight />
          </button>
          <button className="primary" disabled={!trip} onClick={play}>
            {done ? (
              <RotateCcw />
            ) : sim.running ? (
              <Pause fill="currentColor" />
            ) : (
              <Play fill="currentColor" />
            )}
            {done
              ? 'New simulation'
              : ready
                ? 'Start simulation'
                : sim.running
                  ? 'Pause simulation'
                  : 'Resume simulation'}
          </button>
        </div>
      )}
    </aside>
  )
}

function Station({ s, sim, mutate, toggle, focus, routeTo }) {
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
              <strong>{car?.id || 'Free'}</strong>
              <small>{!s.online ? 'Offline' : car ? Math.ceil(car.end - sim.time) + ' min' : 'Ready'}</small>
            </div>
          ))}
        </div>
        <div className="row">
          Waiting queue <strong>{s.queue.size}</strong>
        </div>
        {!!s.queue.size && <div className="queue">{[...s.queue.values()].join('  →  ')}</div>}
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
          {durationText(choice.minutes)} drive · {durationText(choice.wait)} wait ·{' '}
          {durationText(choice.charge)} charge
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
            <ArrowRight />
          </button>
        )}
      </div>
    </>
  )
}

function NetworkPanel({ sim, toggle, open, tab, setTab }) {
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
          {tab === 'Power grid'
            ? feeders.map(([a, b]) => (
                <div key={b} className="row setting">
                  {names[a]} → {names[b]}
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

function Analytics({ sim }) {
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
          Avg. wait<b>{(sim.totalWait / sim.started).toFixed(1)} min</b>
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
        Each bar represents one completed simulation minute. The segment tree calculates the peak and total
        for the selected interval.
      </p>
    </>
  )
}

function Guide({ sim }) {
  return (
    <div className="guide">
      <h3>Explore the city</h3>
      <p>
        Drag to pan, scroll or pinch to zoom, and right-drag to orbit. Select a station to see its chargers.
        Use the crosshair to follow EV-01.
      </p>
      <p>
        Choose Pick on map to move the car to a junction. Compare routes shows the time to reach 80%. The blue
        car uses the selected route. Translucent cars show the alternatives without occupying chargers.
      </p>
      <h3>Inside the simulation</h3>
      {[
        [
          'Weighted graph',
          'Dijkstra searches 49 intersections. The highlighted route has ' +
            (sim.trip?.nodes.length || 0) +
            ' junctions.',
        ],
        [
          'Min-heap',
          'The next of ' +
            sim.events.items.length +
            ' scheduled events occurs at ' +
            clock(sim.events.peek().key, sim.light) +
            '. A second heap prioritizes faster paths.',
        ],
        ['FIFO queue', 'Chargers take the first vehicle in line. Open a station to watch the queue move.'],
        ['Hash map', sim.vehicles.size + ' active EV records are indexed by ID.'],
        [
          'Disjoint set',
          sim.stations.filter((s) => s.online).length +
            ' stations share a component with the power source. Try cutting a line in Network.',
        ],
        ['Segment tree', 'Analytics queries the sum and maximum of minute-by-minute power samples.'],
      ].map(([title, desc]) => (
        <div key={title}>
          <strong>{title}</strong>
          <p>{desc}</p>
        </div>
      ))}
    </div>
  )
}

function Comparison({ sim, routeTo }) {
  const [best, next] = sim.options
  if (!best)
    return <p>There are no reachable stations. Check the roads, power supply and starting battery.</p>
  const scale = 100 / Math.max(...sim.options.map((o) => o.total))
  const smart = sim.policy === 'Smart'
  const lead = next && (smart ? next.total - best.total : next.km - best.km)
  return (
    <>
      <p>
        {smart
          ? 'Ranked by estimated time to reach 80% charge.'
          : 'Nearest mode ranks by distance. Turn on Smart routing to minimize total time.'}{' '}
        {next && (
          <strong>
            {best.station.name}{' '}
            {lead === 0
              ? 'ties with ' + next.station.name
              : 'beats ' +
                next.station.name +
                ' by ' +
                (smart ? durationText(lead) : lead.toFixed(1) + ' km')}
            .
          </strong>
        )}
      </p>
      <div className="barlegend">
        <span>Drive</span>
        <span>Wait</span>
        <span>Charge</span>
      </div>
      {sim.options.map((o) => (
        <button
          className="breakdown"
          key={o.station.id}
          style={{ '--color': o.color }}
          onClick={() => routeTo(o.station.id)}
          disabled={sim.phase !== 'ready'}
        >
          <span className="row">
            <span className="badge">{o.rank}</span>
            <strong>{o.station.name}</strong>
            <b>{durationText(o.total)}</b>
          </span>
          <span className="timeline">
            {[o.minutes, o.wait, o.charge].map((duration, i) => (
              <i key={i} style={{ width: duration * scale + '%' }} />
            ))}
          </span>
          <small>
            {o.km.toFixed(1)} km · {o.minutes.toFixed(1)} drive + {o.wait.toFixed(1)} wait +{' '}
            {o.charge.toFixed(1)} charge
          </small>
        </button>
      ))}
      <p>
        Drive, wait and charge are in minutes. Estimates use departure queues. Later arrivals can change the
        wait.{' '}
        {sim.phase === 'ready'
          ? 'Select a row to override the recommendation.'
          : 'Ghost cars use the forecast and leave real ports free.'}
      </p>
    </>
  )
}

function App() {
  const ref = useRef(null)
  if (!ref.current) ref.current = new Simulation()
  const sim = ref.current
  const host = useRef(),
    view = useRef()
  const [, refresh] = useReducer((n) => n + 1, 0)
  const [panel, open] = useState('')
  const ready = sim.phase === 'ready'
  const picking = panel === 'Start'
  const [tab, setTab] = useState('Stations')
  const powerLayer = panel === 'Network' && tab === 'Power grid'
  const roadLayer = panel === 'Network' && tab === 'Roads'
  const [collapsed, collapse] = useState(false)
  const [layers, showLayers] = useState(false)
  const [labels, showLabels] = useState(true)
  const [flat, setFlat] = useState(false)
  const [error, setError] = useState('')
  useLayoutEffect(() => {
    let map
    try {
      map = createMap(host.current, ref, refresh, setFlat)
      view.current = map
      refresh()
    } catch (err) {
      console.error(err)
      setError('3D view unavailable. Enable WebGL 2 in your browser and reload.')
    }
    const escape = (e) => {
      if (e.key === 'Escape') {
        if (host.current?.querySelector('[data-origin]')) map.fit(ref.current.trip)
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
  const mutate = (fn) => {
    fn()
    refresh()
  }
  function reset() {
    ref.current = new Simulation()
    ref.current.light = sim.light
    map?.reset()
    open('')
    collapse(false)
    setFlat(false)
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
    setFlat(false)
    refresh()
  }
  const selected = sim.stations.find((s) => s.id === panel)
  const routeTo = (id) =>
    mutate(() => {
      sim.plan(id)
      open('')
      map.fit(sim.trip)
      setFlat(false)
      collapse(false)
    })
  const focus = (s) => {
    open('')
    map.fly(...bay(s), 2.2)
  }
  const nav = selected ? 'Network' : panel === 'Network' || panel === 'Analytics' ? panel : 'Simulation'
  return (
    <>
      <header>
        <div className="brand">
          <img src="/bolt.svg" alt="" />
          Voltway
        </div>
        <nav>
          {pages.map(([name, Icon]) => (
            <button
              key={name}
              aria-label={name}
              className={nav === name ? 'active' : ''}
              onClick={() => {
                setTab('Stations')
                open(name === 'Simulation' ? '' : name)
              }}
            >
              <Icon />
              {name}
            </button>
          ))}
        </nav>
        <div className="tools">
          <span className="live">
            <i />
            {sim.stations.some((s) => s.online) ? 'System online' : 'Grid offline'}
          </span>
          <span className="separator" />
          <IconButton label="Simulation guide" icon={CircleHelp} onClick={() => open('Guide')} />
          <IconButton label="Settings" icon={Settings2} onClick={() => open('Settings')} />
        </div>
      </header>
      <main
        className={
          picking
            ? 'pick-mode'
            : panel === 'Network'
              ? 'network-mode'
              : panel === 'Routing'
                ? 'comparison-mode'
                : ''
        }
      >
        <div
          className="map"
          ref={host}
          onPointerDown={(e) => {
            if (e.target.tagName === 'CANVAS') {
              showLayers(false)
              if (!picking) open('')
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
            const count = s.ports.filter(Boolean).length + s.queue.size
            const primary = sim.trip === option && !!option
            const details = !powerLayer && !roadLayer && option
            return (
              <div
                key={s.id}
                id={'pin-' + s.id}
                className={'anchor ' + (primary ? 'target' : '')}
                hidden={picking || (!labels && !powerLayer)}
              >
                <button
                  className={'pin ' + status(s) + (details ? ' ranked' : '')}
                  style={details ? { '--color': option.color } : undefined}
                  onClick={() => open(s.id)}
                  aria-label={s.name + ' station'}
                >
                  <span className="badge">{details ? option.rank : <Zap fill="currentColor" />}</span>
                  {details ? (
                    <span className="label">
                      <strong>
                        {s.name} <b>{durationText(option.total)}</b>
                      </strong>
                      <small>
                        {ready
                          ? count + ' EVs · ' + durationText(option.wait) + ' wait'
                          : primary
                            ? phaseNames[sim.phase]
                            : sim.forecast(option) +
                              ' · ' +
                              durationText(Math.max(0, option.total - sim.time)) +
                              ' left'}
                      </small>
                    </span>
                  ) : (
                    s.name
                  )}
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
                    className={
                      sim.cuts.has(link(a, b))
                        ? 'cut'
                        : sim.stations.find((s) => s.id === b).online
                          ? 'on'
                          : 'off'
                    }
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
            <span className="carlabel">
              <CarFront />
              EV-01
            </span>
          </div>
        </div>
        {picking && (
          <div className="pickhint surface">
            <LocateFixed />
            Choose a starting junction
            <IconButton
              icon={X}
              label="Cancel selection"
              onClick={() => {
                open('')
                map.fit(sim.trip)
              }}
            />
          </div>
        )}
        <Planner
          pick={() => {
            open('Start')
            showLayers(false)
            map.pickStart()
          }}
          sim={sim}
          mutate={mutate}
          map={map}
          reset={reset}
          open={open}
          collapsed={collapsed}
          collapse={() => collapse(!collapsed)}
        />
        <div className="legend surface">
          {(powerLayer ? ['Available', 'Busy', 'Offline'] : ['Best', 'Other', 'Worst']).map((name) => (
            <span className={name.toLowerCase()} key={name}>
              <i />
              {name}
            </span>
          ))}
        </div>
        <div className="playback surface">
          <IconButton label="Reset simulation" icon={RotateCcw} onClick={reset} />
          <div className="separator" />
          <span className="clock">
            {sim.light === 'Evening' ? <MoonStar /> : <Sun />}
            {clock(sim.time, sim.light)}
          </span>
          <div className="separator" />
          {[1, 2, 5, 10].map((n) => (
            <button
              key={n}
              className={sim.speed === n ? 'active' : ''}
              onClick={() => mutate(() => (sim.speed = n))}
            >
              {n}×
            </button>
          ))}
        </div>
        <div className="layers">
          <button className="surface" onClick={() => showLayers(!layers)} aria-label="Layers">
            <Layers />
            <span>Layers</span>
          </button>
          {layers && (
            <div className="popup surface">
              <div className="row">
                Sunlight
                <select
                  aria-label="Sunlight"
                  value={sim.light}
                  onChange={(e) => mutate(() => (sim.light = e.target.value))}
                >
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
                Overhead view
                <Switch
                  label="Overhead view"
                  value={flat}
                  onChange={() => {
                    map.tilt()
                  }}
                />
              </div>
            </div>
          )}
        </div>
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
          </div>
          <div className="surface">
            <IconButton label="Follow EV" icon={LocateFixed} onClick={() => map.track()} />
            <IconButton
              label="Reset view"
              icon={MapIcon}
              onClick={() => {
                map.reset()
                setFlat(false)
              }}
            />
          </div>
        </div>
        {!!panel && !picking && (
          <aside className="panel surface" key={panel}>
            <div className="row title">
              <h2>
                {selected?.name || { Guide: 'Simulation guide', Routing: 'Route comparison' }[panel] || panel}
              </h2>
              <IconButton label="Close" icon={X} onClick={() => open('')} />
            </div>
            <div className="content">
              {selected && <Station {...{ s: selected, sim, mutate, toggle, focus, routeTo }} />}
              {panel === 'Network' && (
                <NetworkPanel
                  {...{ sim, toggle, open, tab }}
                  setTab={(name) => {
                    setTab(name)
                    if (name === 'Power grid') map.reset()
                    if (name === 'Roads') map.fit(sim.trip)
                    setFlat(false)
                  }}
                />
              )}
              {panel === 'Analytics' && <Analytics sim={sim} />}
              {panel === 'Guide' && <Guide sim={sim} />}
              {panel === 'Routing' && <Comparison sim={sim} routeTo={routeTo} />}
              {panel === 'Settings' && (
                <>
                  <div className="row setting">
                    Follow car at 1× and 2×{' '}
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
                    Background EV arrivals{' '}
                    <Switch
                      label="Background EV arrivals"
                      value={sim.demand}
                      onChange={() => mutate(() => (sim.demand = !sim.demand))}
                    />
                  </div>
                  <p>Generate an extra vehicle every 90 simulated seconds while the trip runs.</p>
                  <div className="row setting">
                    Starting battery <strong>{sim.battery}%</strong>
                  </div>
                  <input
                    type="range"
                    aria-label="Starting battery"
                    min="1"
                    max="75"
                    value={sim.battery}
                    disabled={sim.phase !== 'ready'}
                    onChange={(e) =>
                      mutate(() => {
                        sim.battery = Number(e.target.value)
                        sim.plan()
                        map.fit(sim.trip)
                      })
                    }
                  />
                  <p>
                    {sim.phase === 'ready'
                      ? 'The planner filters stations outside your remaining range.'
                      : 'Reset the simulation to change the starting charge.'}
                  </p>
                  <button className="secondary" onClick={() => open('Guide')}>
                    <BookOpen /> Simulation guide
                  </button>
                </>
              )}
            </div>
          </aside>
        )}
        {error && (
          <div className="error">
            <p className="surface">{error}</p>
          </div>
        )}
      </main>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
