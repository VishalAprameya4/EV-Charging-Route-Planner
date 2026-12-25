import React from 'react'

// Half rounds up, also when binary floats put 5.45 just below the half.
export const oneDecimal = (n) => (Math.round((n + 1e-9) * 10) / 10).toFixed(1)

export function durationText(minutes) {
  const totalSeconds = Math.round(minutes * 60)
  const whole = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (!seconds) return whole + ' min'
  if (!whole) return seconds + 's'
  return whole + 'm ' + String(seconds).padStart(2, '0') + 's'
}

// Electric vehicles in India carry a green number plate with white lettering.
export function Plate({ id, className = '', ...props }) {
  return (
    <span className={'plate ' + className} {...props}>
      {id}
    </span>
  )
}

// Each station is a lane on one clock: drive, wait, charge. Rows keep their
// place in the DOM and slide to their rank, so a change of order is visible.
export function Lanes({ rows, selected, hot, plain, elapsed, onPick, note }) {
  const end = Math.max(5, ...rows.map((r) => r.total))
  const best = Math.min(...rows.map((r) => r.total))
  const share = (n) => (n / end) * 100 + '%'
  const ordered = [...rows].sort((a, b) => a.id.localeCompare(b.id))
  const ticks = Array.from({ length: Math.floor(end / 5) + 1 }, (_, i) => i * 5)
  return (
    <div className="lanes" style={{ '--count': rows.length }}>
      <div className="lanelist">
        {ordered.map((r) => {
          const Row = onPick ? 'button' : 'div'
          const parts = [
            ['Drive', r.minutes],
            ['Wait', r.wait],
            ['Charge', r.charge],
          ]
          return (
            <Row
              key={r.id}
              className={
                'lane' + (selected === r.id ? ' selected' : '') + (hot === r.id ? ' hot' : '') + (plain ? ' plain' : '')
              }
              style={{ '--row': rows.indexOf(r), '--color': r.color || '#8696a8' }}
              onClick={onPick && (() => onPick(r.id))}
              title={parts.map(([n, v]) => n + ' ' + durationText(v)).join(', ')}
            >
              <span className="rank">{r.rank ?? ''}</span>
              <span className="lanename">{r.name}</span>
              <span className="bar">
                {!plain &&
                  parts.map(([name, v]) =>
                    v > 0.004 ? (
                      <i key={name} className={name.toLowerCase()} style={{ width: share(v) }}>
                        {name === 'Wait' && v / end < 0.13 ? '' : oneDecimal(v)}
                      </i>
                    ) : null,
                  )}
                {elapsed != null && <b className="now" style={{ left: share(Math.min(elapsed, end)) }} />}
              </span>
              <span className="lanetotal">
                {plain ? '?' : note ? note(r) : r.total === best ? durationText(r.total) : '+' + durationText(r.total - best)}
              </span>
            </Row>
          )
        })}
      </div>
      <div className="axis" aria-hidden="true">
        <span>
          {ticks.map((t) => (
            <i key={t} style={{ left: share(t) }}>
              {t && t + 5 > end ? t + ' min' : t}
            </i>
          ))}
        </span>
      </div>
    </div>
  )
}

export function LaneKey() {
  return (
    <div className="lanekey">
      <span className="drive">Drive</span>
      <span className="wait">Wait</span>
      <span className="charge">Charge to 80%</span>
    </div>
  )
}
