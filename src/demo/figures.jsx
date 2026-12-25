import React from 'react'
import { origins, roads, stations } from '../network'
import { concepts, bucketOf, nameOf, num, FIRST } from './chapters'
import { Lanes, LaneKey, Plate, durationText } from '../ui'

const move = (x, y) => ({ transform: `translate(${x}px, ${y}px)` })
const Arrow = ({ from, to }) => {
  const [dx, dz] = to.split(',').map((n, i) => n - from.split(',')[i])
  return (
    <svg className="dir" viewBox="0 0 24 24" style={{ transform: `rotate(${(Math.atan2(dx, -dz) * 180) / Math.PI}deg)` }}>
      <path d="M12 21V4M5 11l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  )
}
const coord = (id) => '(' + id.replace(',', ', ') + ')'

function HeapFigure({ items, hot, versus, out, unit, kinds, compact }) {
  const W = 560
  const depth = Math.max(compact ? 4 : 3, Math.floor(Math.log2(items.length || 1)) + 1)
  const gap = compact ? 38 : depth > 4 ? 46 : 54
  const at = (i) => {
    const level = Math.floor(Math.log2(i + 1))
    const slots = 2 ** level
    return [((i + 1 - slots + 0.5) / slots) * W, 26 + level * gap]
  }
  const top = depth * gap + 22
  const cell = Math.min(52, (W - 24) / Math.max(items.length, 1))
  const left = (W - cell * items.length) / 2
  const half = Math.min(22, W / 2 ** depth - 1)
  const state = (i) => (i === hot ? 'hot' : i === versus ? 'versus' : i === 0 ? 'top' : '')
  return (
    <div className="fig">
      <svg viewBox={`0 0 ${W} ${compact ? top - 24 : top + 54}`} className="heap" role="img" aria-label={'Heap array: ' + items.map((x) => num(x.key)).join(', ')}>
        {items.map((_, i) => {
          if (!i) return null
          const [x, y] = at(i),
            [px, py] = at((i - 1) >> 1)
          const live = i === hot || i === versus
          return <line key={i} x1={px} y1={py} x2={x} y2={y} className={live && ((i - 1) >> 1) === Math.min(hot, versus) ? 'hot' : ''} />
        })}
        {items.map((item, i) => (
          <g key={item.id} className={'node ' + state(i) + ' ' + (kinds ? kinds(item) : '')} style={move(...at(i))}>
            <rect x={-half} y="-15" width={half * 2} height="30" rx="15" />
            <text y="5">{num(item.key, half < 20 ? 1 : 2)}</text>
          </g>
        ))}
        {out != null && (
          <g className="node out" style={move(W - 44, 26)}>
            <rect x="-22" y="-15" width="44" height="30" rx="15" />
            <text y="5">{num(+out)}</text>
            <text y="32" className="tag">
              popped
            </text>
          </g>
        )}
        {(compact ? [] : items).map((item, i) => (
          <g key={'a' + i} className={'slot ' + state(i)} style={move(left + i * cell, top)}>
            <rect width={cell} height="28" />
            <text x={cell / 2} y="19">
              {num(item.key, cell < 34 ? 1 : 2)}
            </text>
            <text x={cell / 2} y="43" className="tag">
              {i}
            </text>
          </g>
        ))}
        {!items.length && (
          <text x={W / 2} y={90} className="empty">
            The heap is empty
          </text>
        )}
      </svg>
      {unit && <p className="note">{unit}</p>}
    </div>
  )
}

function AdjacencyFigure({ node, hot, show }) {
  const list = show === 0 ? [] : roads.get(node)
  return (
    <div className="fig adjacency">
      <div className="from">
        <small>Key</small>
        <code>{node}</code>
        <span>{origins[node]}</span>
      </div>
      <div className="entries">
        <small>Value: a list of roads</small>
        {show === 0 && <div className="entry blank">…</div>}
        {list.map((r) => (
          <div className={'entry ' + (hot === r.to ? 'hot' : '')} key={r.to}>
            <Arrow from={node} to={r.to} />
            <code>to {coord(r.to)}</code>
            <b>{num(r.minutes)} min</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function SearchFigure({ items, dist, done, out }) {
  return (
    <div className="fig search">
      <h4>The heap of junctions to visit, by minutes</h4>
      <HeapFigure items={items} out={out} compact />
      <table>
        <thead>
          <tr>
            <th>Best so far</th>
            {stations.map((s) => (
              <th key={s.id}>{s.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>minutes</td>
            {stations.map((s) => (
              <td key={s.id} className={done.has(s.node) ? 'done' : dist.has(s.node) ? 'open' : ''}>
                {dist.has(s.node) ? num(dist.get(s.node)) : '∞'}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function Parents({ chain }) {
  return (
    <div className="fig parents">
      <h4>Following parents back from Riverside</h4>
      <div>
        {chain.map((id, i) => (
          <React.Fragment key={id}>
            {i > 0 && <Arrow from="0,0" to="1,0" />}
            <code className={i === chain.length - 1 ? 'hot' : ''}>{coord(id)}</code>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

function KeyFigure({ a, b, name }) {
  return (
    <div className="fig keyfig">
      <div>
        <code>link('{a}', '{b}')</code>
        <code>link('{b}', '{a}')</code>
      </div>
      <Arrow from="0,0" to="1,0" />
      <div className="same">
        <code>{name}</code>
        <span>one name, whichever end you start from</span>
      </div>
    </div>
  )
}

function BucketFigure({ name, entries, look, found }) {
  const target = look && bucketOf(look)
  return (
    <div className="fig buckets">
      <h4>
        <code>{name}</code> {entries.length === 1 ? 'holds 1 key' : `holds ${entries.length} keys`}
      </h4>
      {look && (
        <p className={'lookup ' + (found ? 'yes' : 'no')}>
          <code>{look}</code> hashes to bucket <b>{target}</b>: {found ? 'found' : 'not here'}
        </p>
      )}
      <div className="bucketlist">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className={'bucket ' + (look && target === i ? (found ? 'done' : 'hot') : '')}>
            <span>{i}</span>
            <div>
              {entries
                .filter(([k]) => bucketOf(k) === i)
                .map(([k, v]) => (
                  <code key={k} className={k === look ? 'match' : ''} title={v}>
                    {k}
                  </code>
                ))}
            </div>
          </div>
        ))}
      </div>
      <p className="note">Simplified to 8 buckets for the drawing. JavaScript picks its own hash and table size.</p>
    </div>
  )
}

function ForestFigure({ nodes, hot = [], dead = [] }) {
  const W = 560
  const kids = (id) => nodes.filter((n) => n.parent === id && n.id !== id)
  const width = (id) => Math.max(1, kids(id).reduce((n, k) => n + width(k.id), 0))
  const pos = {}
  const roots = nodes.filter((n) => n.parent === n.id)
  const total = roots.reduce((n, r) => n + width(r.id), 0)
  const lay = (id, x, level) => {
    const w = width(id)
    pos[id] = [((x + w / 2) / total) * W, 30 + level * 74]
    for (const k of kids(id)) {
      lay(k.id, x, level + 1)
      x += width(k.id)
    }
  }
  let x = 0
  for (const r of roots) {
    lay(r.id, x, 0)
    x += width(r.id)
  }
  const w = 88
  return (
    <div className="fig forestfig">
      <svg viewBox={`0 0 ${W} 210`} role="img" aria-label="Groups of connected stations">
        {nodes.map((n) => {
          if (n.parent === n.id) return null
          const [x1, y1] = pos[n.id],
            [x2, y2] = pos[n.parent]
          return <line key={n.id} x1={x1} y1={y1 - 16} x2={x2} y2={y2 + 18} className={hot.includes(n.id) ? 'hot' : ''} />
        })}
        {nodes.map((n) => (
          <g
            key={n.id}
            style={move(...pos[n.id])}
            className={
              'node ' + (dead.includes(n.id) ? 'dead ' : n.id === 'Grid' ? 'done ' : '') + (hot.includes(n.id) ? 'hot' : '')
            }
          >
            <rect x={-w / 2} y="-16" width={w} height="32" rx="7" />
            <text y="5">{nameOf(n.id)}</text>
          </g>
        ))}
      </svg>
      <table>
        <tbody>
          <tr>
            <th>member</th>
            {nodes.map((n) => (
              <th key={n.id}>{nameOf(n.id)}</th>
            ))}
          </tr>
          <tr>
            <td>parent</td>
            {nodes.map((n) => (
              <td key={n.id} className={hot.includes(n.id) ? 'hot' : ''}>
                {nameOf(n.parent)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function QueueFigure({ time, ports, line, head, tail, moved }) {
  return (
    <div className="fig queuefig">
      <h4>Ports at minute {num(time, 1)}</h4>
      <div className="bays">
        {ports.map((c, i) => (
          <div key={i} className={'bay ' + (c ? (c.id === moved ? 'hot' : '') : 'free')}>
            {c ? <Plate id={c.id} key={c.id} /> : <span>Free</span>}
            <small>{c ? num(c.left, 1) + ' min left' : 'port ' + i}</small>
          </div>
        ))}
      </div>
      <h4>Waiting line</h4>
      <div className="line">
        <span className="end">
          front
          <code>head = {head}</code>
        </span>
        <div className="road">
          {line.map((c) => (
            <div key={c.id}>
              <small>position {c.slot}</small>
              <Plate id={c.id} />
              <small>needs {num(c.need, 1)} min</small>
            </div>
          ))}
          {!line.length && <em>Nobody is waiting</em>}
        </div>
        <span className="end">
          back
          <code>tail = {tail}</code>
        </span>
      </div>
    </div>
  )
}

function ForecastFigure({ items, line, drive, hot, wait }) {
  return (
    <div className="fig forecast">
      <div className="line">
        <span className="end">next in line</span>
        <div className="road">
          {line.map((c) => (
            <div key={c.id}>
              <Plate id={c.id} />
              <small>needs {num(c.need, 1)} min</small>
            </div>
          ))}
          <div className="you">
            <Plate id="EV-01" />
            <small>arrives at {num(drive)}</small>
          </div>
        </div>
      </div>
      <HeapFigure items={items} hot={hot} unit="Heap of minutes at which each of the four ports is free" />
      {wait != null && (
        <p className="result">
          Wait <b>{durationText(wait)}</b>
        </p>
      )}
    </div>
  )
}

function TreeFigure({ n, sum, max, hot = [], trail = [], used = [], range, leavesOnly, first = FIRST }) {
  const W = 600
  const levels = Math.log2(n)
  const nodes = Array.from({ length: 2 * n - 1 }, (_, k) => k + 1)
  const kw = (v) => Math.round(v).toLocaleString('en-US')
  return (
    <div className="fig treefig">
      <svg viewBox={`0 0 ${W} 274`} role="img" aria-label="Segment tree of power samples">
        {nodes.map((i) => {
          const level = Math.floor(Math.log2(i))
          const slots = 2 ** level
          const cell = W / slots
          const x = (i - slots) * cell
          if (leavesOnly && level < levels) return null
          const w = Math.min(cell - 6, 190)
          const inRange = range && level === levels && i - n >= range[0] && i - n < range[1]
          const cls = hot.includes(i) ? 'hot' : used.includes(i) ? 'done' : trail.includes(i) ? 'open' : inRange ? 'in' : ''
          return (
            <g key={i} className={'node ' + cls} style={move(x + cell / 2, 4 + level * 60)}>
              {i > 1 && !leavesOnly && <line x1="0" y1="0" x2={i % 2 ? -cell / 2 : cell / 2} y2="-14" />}
              <rect x={-w / 2} width={w} height="46" rx="6" />
              <text y="19">{level === levels ? kw(sum[i]) : 'sum ' + kw(sum[i])}</text>
              <text y="36" className="sub">
                {level === levels ? 'kW' : 'max ' + kw(max[i])}
              </text>
              {level === levels && (
                <text y="64" className="tag">
                  min {first + i - n}
                </text>
              )}
            </g>
          )
        })}
        {range && (
          <rect
            className="range"
            x={(range[0] / n) * W + 1}
            y="180"
            width={((range[1] - range[0]) / n) * W - 2}
            height="92"
            rx="8"
          />
        )}
      </svg>
    </div>
  )
}

const kindOf = ({ value }) => (value.kind === 'user' || value.car?.id === 'EV-01' ? 'you' : value.kind)
function EventFigure({ sim, items }) {
  const next = sim.events.peek()
  const { kind, station, car } = next.value
  const what = {
    user: 'EV-01 arrives at ' + sim.trip.station.name,
    complete: `${car?.id} finishes at ${station?.name}`,
    sample: 'Record the power in use',
    arrival: 'Check for a new arrival',
  }[kind]
  return (
    <div className="fig events">
      <div className="nextevent">
        <span>
          Clock <b>{sim.time.toFixed(1)}</b>
        </span>
        <span>
          Next, at minute {num(next.key)}: <strong>{what}</strong>
        </span>
      </div>
      <HeapFigure items={items} kinds={kindOf} compact />
      <div className="kinds">
        <span className="you">EV-01</span>
        <span className="complete">Charge ends</span>
        <span className="sample">Record power</span>
        <span className="arrival">New arrival</span>
      </div>
    </div>
  )
}

function Recap({ go }) {
  return (
    <table className="fig recap">
      <thead>
        <tr>
          <th>Idea</th>
          <th>Question it answers</th>
          <th>Main cost</th>
        </tr>
      </thead>
      <tbody>
        {concepts.map((c) => (
          <tr key={c.id}>
            <td>
              <button onClick={() => go(c.id)}>{c.title}</button>
            </td>
            <td>{c.ask}</td>
            <td>
              <code>{c.cost[0]}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Figure({ fig, go, sim, events }) {
  switch (fig.kind) {
    case 'heap':
      return <HeapFigure {...fig} unit="Below the tree: the same heap as an array, with its indexes" />
    case 'list':
      return <AdjacencyFigure {...fig} />
    case 'search':
      return <SearchFigure {...fig} />
    case 'parents':
      return <Parents {...fig} />
    case 'key':
      return <KeyFigure a={fig.a} b={fig.b} name={fig.key} />
    case 'buckets':
      return <BucketFigure {...fig} />
    case 'forest':
      return <ForestFigure {...fig} />
    case 'queue':
      return <QueueFigure {...fig} />
    case 'forecast':
      return <ForecastFigure {...fig} />
    case 'lanes':
      return (
        <div className="fig">
          <Lanes {...fig} note={fig.rows[0].rank == null && !fig.plain ? (r) => durationText(r.total) : undefined} />
          {!fig.plain && <LaneKey />}
        </div>
      )
    case 'events':
      return <EventFigure sim={sim} items={events} />
    case 'tree':
      return <TreeFigure {...fig} />
    case 'recap':
      return <Recap go={go} />
  }
}
