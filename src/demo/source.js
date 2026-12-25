// Named excerpts of the real source. Lines that only feed the demo are hidden.
export const blocks = {
  roads: ['network.js', 'export const roads = new Map()'],
  link: ['network.js', 'export const link =', 'export const link ='],
  search: ['network.js', '  while (frontier.peek()) {'],
  path: ['network.js', '  return (node) => {', '    for (let at = node'],
  push: ['structures.js', '  push(key, value) {'],
  pop: ['structures.js', '  pop() {'],
  queue: ['structures.js', '  enqueue(id) {', '    return id'],
  find: ['structures.js', '  find(id) {'],
  union: ['structures.js', '  union(a, b) {'],
  set: ['structures.js', '  set(index, value) {'],
  query: ['structures.js', '  query(start, end) {'],
  power: ['simulation.js', '    this.grid = new DisjointSet', '      s.online = online'],
  serve: ['simulation.js', '  serve(s) {'],
  estimate: ['simulation.js', '  estimate(s, drive) {'],
  plan: ['simulation.js', '    for (const station of this.stations) {', '    this.options.sort'],
  search_call: ['simulation.js', '  plan(selected) {', '      const path = pathTo'],
  step: ['simulation.js', '    while (this.events.peek()?.key <= target) {'],
  schedule: ['simulation.js', '  schedule(s, car, duration) {'],
  sample: ['simulation.js', "    if (kind === 'sample') {"],
  stats: ['simulation.js', '  stats(minutes) {'],
}

export function excerpt(files, name) {
  const [file, start, end] = blocks[name]
  const lines = files[file].split(/\r?\n/)
  const from = lines.findIndex((l) => l.startsWith(start))
  if (from < 0) throw new Error('Missing excerpt ' + name)
  const indent = start.match(/^ */)[0]
  let to = from
  while (end ? !lines[to].startsWith(end) : lines[to] !== indent + '}') {
    if (++to >= lines.length) throw new Error('Unterminated excerpt ' + name)
  }
  return {
    file,
    lines: lines
      .slice(from, to + 1)
      .map((text, i) => ({ n: from + i + 1, text: text.slice(indent.length) }))
      .filter((l) => !l.text.includes('observe')),
  }
}
