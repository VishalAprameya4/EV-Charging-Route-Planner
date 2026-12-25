import * as T from 'three'

// Batch the architectural details into indexed surfaces to keep draw calls low.
export class Model {
  positions = []
  normals = []
  colors = []
  uv = []
  indices = []
  color = new T.Color()
  face(a, b, c, d, tint, u = 0, v = 0, shade = 1) {
    const offset = this.positions.length / 3
    const ax = b[0] - a[0],
      ay = b[1] - a[1],
      az = b[2] - a[2]
    const bx = c[0] - a[0],
      by = c[1] - a[1],
      bz = c[2] - a[2]
    const nx = ay * bz - az * by,
      ny = az * bx - ax * bz,
      nz = ax * by - ay * bx
    const len = Math.hypot(nx, ny, nz) || 1
    const { r, g, b: blue } = this.color.set(tint)
    for (const p of [a, b, c, d]) {
      this.positions.push(...p)
      this.normals.push(nx / len, ny / len, nz / len)
      const f = p === a || p === b ? shade : 1
      this.colors.push(r * f, g * f, blue * f)
    }
    this.uv.push(0, 0, u, 0, u, v, 0, v)
    this.indices.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3)
  }
  plane(x, y, z, w, d, color, angle = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle)
    const at = (u, v) => [x + u * w * c + v * d * s, y, z + v * d * c - u * w * s]
    this.face(at(-0.5, 0.5), at(0.5, 0.5), at(0.5, -0.5), at(-0.5, -0.5), color, 1, 1)
  }
  box(x, y, z, w, h, d, color, shade = 0.85) {
    const a = x - w / 2,
      b = x + w / 2,
      l = z - d / 2,
      r = z + d / 2,
      t = y + h
    this.face([a, y, r], [b, y, r], [b, t, r], [a, t, r], color, 0, 0, shade)
    this.face([b, y, r], [b, y, l], [b, t, l], [b, t, r], color, 0, 0, shade)
    this.face([b, y, l], [a, y, l], [a, t, l], [b, t, l], color, 0, 0, shade)
    this.face([a, y, l], [a, y, r], [a, t, r], [a, t, l], color, 0, 0, shade)
    this.plane(x, t, z, w, d, color)
  }
  cylinder(x, y, z, r, h, color, sides = 10, top = r) {
    const at = (i, r, y) => [
      x + Math.cos((i * Math.PI * 2) / sides) * r,
      y,
      z - Math.sin((i * Math.PI * 2) / sides) * r,
    ]
    for (let i = 0; i < sides; i++) {
      const a = at(i, top, y + h),
        b = at(i + 1, top, y + h)
      this.face(at(i, r, y), at(i + 1, r, y), b, a, color, 0, 0, 0.72)
      if (top) this.face([x, y + h, z], a, b, [x, y + h, z], color)
    }
  }
  geometry() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(this.normals, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.setIndex(this.indices)
    return geo
  }
  mesh(options = {}, basic = false) {
    const Material = basic ? T.MeshBasicMaterial : T.MeshLambertMaterial
    return new T.Mesh(this.geometry(), new Material({ vertexColors: true, ...options }))
  }
}

export function canvasTexture(size, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  draw(canvas.getContext('2d'), size)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

// A continuous body shell with raked windscreens and beveled shoulders.
export function vehicle(color) {
  const m = new Model()
  const dark = 0x243649
  function hull(sections, paint) {
    let last
    for (const [y, w, rear, nose, cut] of sections) {
      const p = [
        [-w, y, nose - cut],
        [-w + cut, y, nose],
        [w - cut, y, nose],
        [w, y, nose - cut],
        [w, y, rear + cut],
        [w - cut, y, rear],
        [-w + cut, y, rear],
        [-w, y, rear + cut],
      ]
      if (last) for (let i = 0; i < 8; i++) m.face(last[i], last[(i + 1) % 8], p[(i + 1) % 8], p[i], paint)
      last = p
    }
    for (let i = 1; i < 7; i++) m.face(last[0], last[i], last[i + 1], last[i + 1], paint)
  }
  hull(
    [
      [0.17, 0.91, -2.17, 2.18, 0.23],
      [0.5, 1, -2.28, 2.29, 0.25],
      [0.93, 0.95, -2.22, 2.13, 0.3],
      [1.03, 0.91, -2.16, 1.45, 0.27],
    ],
    color,
  )
  hull(
    [
      [1, 0.93, -1.94, 1.46, 0.22],
      [1.54, 0.76, -1.12, 0.57, 0.24],
    ],
    dark,
  )
  hull(
    [
      [1.53, 0.78, -1.14, 0.61, 0.25],
      [1.6, 0.73, -1.06, 0.54, 0.22],
    ],
    color,
  )
  m.plane(0, 1.61, -0.3, 1.25, 1.3, dark)
  for (const side of [-1, 1]) {
    for (const z of [-1.42, 1.42]) {
      m.box(0.91 * side, 0, z, 0.26, 0.65, 0.69, 0x1e242a)
      m.box(1.05 * side, 0.13, z, 0.04, 0.4, 0.44, 0xadbbcb)
    }
    m.box(0.55 * side, 0.72, 2.187, 0.59, 0.15, 0.105, 0xffffff)
    m.box(0.53 * side, 0.74, -2.25, 0.61, 0.17, 0.13, 0xff4939)
    m.box(0.99 * side, 1, 0.74, 0.26, 0.13, 0.23, color)
    m.box(0.85 * side, 1, -0.28, 0.08, 0.56, 0.09, color)
  }
  m.box(0, 0.32, 2.26, 1, 0.18, 0.08, dark)
  return m.mesh()
}
