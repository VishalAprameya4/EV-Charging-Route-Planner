import * as T from 'three'
import { Model, canvasTexture, vehicle } from './models'
import { stations, bay, bridge } from './network'

function facade(type, random, lights = false) {
  const texture = canvasTexture(512, (ctx) => {
    const rect = (x, y, w, h, c) => {
      ctx.fillStyle = c
      ctx.fillRect(x, y, w, h)
    }
    rect(0, 0, 512, 512, lights ? '#000000' : '#fafaf9')
    const inset = [13, 4, 1, 9][type]
    const sill = [16, 10, 2, 8][type]
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const x = i * 64 + inset,
          y = j * 64 + sill
        const width = 64 - 2 * inset,
          height = 64 - sill * 1.55
        if (lights) {
          // Reuse the window grid for emissive glass, leaving frames and blinds dark.
          if (random() > (type === 2 ? 0.29 : 0.34)) continue
          const glow = ctx.createLinearGradient(x, y, x, y + height)
          const warm = random() > 0.2
          glow.addColorStop(0, warm ? '#ffdc95' : '#acdaff')
          glow.addColorStop(1, warm ? '#ec8038' : '#5795cd')
          ctx.globalAlpha = 0.58 + 0.42 * random()
          rect(x + 1, y + 4, width - 2, height - 5, glow)
          ctx.globalAlpha = 1
          if (type !== 2) rect(x + width / 2 - 1, y, 2, height, '#301c17')
          if (random() < 0.4) rect(x, y, width, height * 0.3, '#090808')
          continue
        }
        rect(x - 2, y - 2, width + 4, height + 4, '#dadcde')
        const glass = ctx.createLinearGradient(x, y, x, y + height)
        glass.addColorStop(0, type === 2 ? '#7e95a6' : '#788694')
        glass.addColorStop(1, type === 2 ? '#c3dae3' : '#b5c1c9')
        rect(x, y, width, height, glass)
        rect(x, y, width, 4, 'rgba(27,40,57,.21)')
        if (random() < 0.42) rect(x, y, width, height * random(), 'rgba(250,249,244,.55)')
        if (type !== 2) rect(x + width / 2 - 1, y, 2, height, '#dae0e3')
        if (type === 1 || type === 3) rect(x, y + height * 0.65, width, 2, '#cfd9da')
        if (type === 0) rect(x - 3, y + height, width + 6, 3, '#ffffff')
      }
  })
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.anisotropy = 4
  return texture
}

export function buildCity(scene) {
  let seed = 45
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const rand = (a, b) => a + (b - a) * random()
  const pick = (array) => array[Math.floor(random() * array.length)]
  const city = new Model(),
    street = new Model(),
    shadows = new Model()
  const walls = [new Model(), new Model(), new Model(), new Model()]
  const lamps = new Model(),
    pools = new Model(),
    glints = new Model()
  const halos = []
  const leaves = [],
    cars = [],
    boats = []
  const stone = 0xe6e5df,
    white = 0xfafaf7,
    curb = 0xf2f1eb,
    metal = 0x819098
  const road = 0x9ba1a6,
    grass = 0xabc883
  const treeColors = [0x7cac5a, 0x9abf66, 0x76a76a, 0x6d9e54, 0xabc765, 0x92b968, 0x609567]
  const ground = 0.22
  const shadow = (x, z, w, h, y = 0.24) => shadows.plane(x, y, z, w, h, 0xffffff)
  function tree(x, z, size = 1) {
    const scale = size * rand(0.9, 1.39)
    const poplar = random() < 0.17
    const r = (poplar ? 1.24 : 2.15) * scale
    city.box(x, ground, z, 0.45, 3.7 * scale, 0.45, 0x887660)
    leaves.push({ x, y: scale * 4.3, z, r, h: scale * (poplar ? 4 : rand(1.9, 2.8)), c: pick(treeColors) })
    shadow(x, z, r * 3.2, r * 3.2, 0.31)
  }
  function lamp(x, z, dx, dz) {
    const bulbX = x + dx * 1.55,
      bulbZ = z + dz * 1.55
    city.box(x, 0.2, z, 0.26, 0.52, 0.26, metal)
    city.box(x, 0.2, z, 0.14, 5.55, 0.14, metal)
    city.box(
      x + dx * 0.83,
      5.65,
      z + dz * 0.83,
      0.17 + Math.abs(dx) * 1.65,
      0.13,
      0.17 + Math.abs(dz) * 1.65,
      metal,
    )
    city.box(bulbX, 5.67, bulbZ, 0.58 + Math.abs(dx) * 0.56, 0.19, 0.58 + Math.abs(dz) * 0.56, metal)
    lamps.box(bulbX, 5.48, bulbZ, 0.55 + Math.abs(dx) * 0.47, 0.4, 0.55 + Math.abs(dz) * 0.47, 0xffefbd)
    halos.push(bulbX, 5.96, bulbZ)
    pools.plane(bulbX, 0.32, bulbZ, 20, 20, 0xffab58)
  }
  function building(x, z, w, d, floors, style, base = ground) {
    const wall = walls[style]
    const y = base + floors * 3.1
    const color = pick([0xffffff, 0xfaf6ee, 0xf9f9f7, 0xf1efea, 0xf3f5f7, 0xefece3])
    const a = x - w / 2,
      b = x + w / 2,
      l = z - d / 2,
      r = z + d / 2
    const cuts = style === 2 ? Math.min(w, d) * 0.17 : 0.28
    const path = [
      [a, l + cuts],
      [a, r - cuts],
      [a + cuts, r],
      [b - cuts, r],
      [b, r - cuts],
      [b, l + cuts],
      [b - cuts, l],
      [a + cuts, l],
    ]
    for (let i = 0; i < 8; i++) {
      const [x1, z1] = path[i],
        [x2, z2] = path[(i + 1) % 8]
      const columns = Math.max(1, Math.round(Math.hypot(x1 - x2, z1 - z2) / 2.75))
      wall.face(
        [x1, base, z1],
        [x2, base, z2],
        [x2, y, z2],
        [x1, y, z1],
        color,
        columns / 8,
        floors / 8,
        0.64,
      )
      // Shift by whole windows to vary lit rooms between neighbouring facades.
      const u = Math.floor(x1 * 13 + z1 * 5) / 8,
        v = Math.floor(x1 * 7 - z1 * 9) / 8
      for (let j = wall.uv.length - 8; j < wall.uv.length; j += 2) {
        wall.uv[j] += u
        wall.uv[j + 1] += v
      }
      city.face([x, y, z], [x1, y, z1], [x2, y, z2], [x2, y, z2], 0xd6d8d6)
    }
    if (base === ground) {
      shadow(x, z, w * 1.65, d * 1.65)
      if (style !== 2) {
        city.box(x, 3.18, z, w + 0.85, 0.36, d + 0.85, white)
        if (random() < 0.5) {
          city.box(x, 2.72, r + 0.59, w * 0.54, 0.26, 1.3, pick([0x607580, 0xc69570, 0x61948f, white]))
        }
      }
    }
    if (style === 2) {
      for (let h = 3.1; h <= floors * 3.1 + 0.1; h += 6.2) {
        for (let i = 0; i < 8; i++) {
          const [a, b] = path[i],
            [c, d] = path[(i + 1) % 8]
          const y = base + h
          city.face([a, y - 0.45, b], [c, y - 0.45, d], [c, y, d], [a, y, b], white)
        }
      }
    } else {
      if (style === 1) {
        for (let h = 6.2; h < floors * 3.1 - 0.1; h += 6.2)
          city.box(x, h + base - 0.15, z, w + 0.54, 0.31, d + 0.54, color)
      }
      if (style === 3) {
        for (let p = a + 0.1; p <= b; p += w / Math.round(w / 3.5))
          city.box(p, base, z, 0.46, y - base, d + 0.48, white)
      }
      city.box(x, y, z, w + 0.48, 0.38, d + 0.48, white)
      city.plane(x, y + 0.4, z, w - 1, d - 1, 0xd2d3cf)
      for (const s of [-1, 1]) {
        city.box(x, y + 0.38, z + (s * (d - 0.32)) / 2, w, 0.46, 0.36, white)
        city.box(x + (s * (w - 0.32)) / 2, y + 0.38, z, 0.36, 0.46, d, white)
      }
    }
    if (floors >= 8 && base === ground) {
      building(x, z, w * 0.72, d * 0.73, 2, 2, y + 0.42)
      return
    }
    // Rooftop stair core, vents, skylights and condenser fans.
    const top = y + 0.41
    city.box(x - w * 0.18, top, z - d * 0.14, w * 0.32, 1.54, d * 0.36, 0xeaebe8)
    city.box(x - w * 0.18, top + 1.54, z - d * 0.14, w * 0.33, 0.13, d * 0.37, white)
    if (random() < 0.24) city.cylinder(x - w * 0.2, top + 1.6, z - d * 0.14, 1.46, 2.2, 0xb4b9b7)
    for (let i = 0; i < Math.floor(d / 7); i++) {
      const p = z - d * 0.21 + i * 2.35
      city.box(x + w * 0.2, top, p, 2.4, 0.83, 2, 0xf3f3ed)
      city.cylinder(x + w * 0.2, top + 0.84, p, 0.68, 0.06, 0x99a2a7, 8)
    }
    if (random() < 0.52) city.box(x, top, z + d * 0.3, w * 0.45, 0.4, 1, 0xf8f8f5)
  }

  function tower(x, z, height, radius) {
    // Ribbed glass rotunda with a recessed crown.
    const rings = 20
    for (let j = 0; j < rings; j++) {
      const theta = (j * Math.PI * 2) / rings
      const next = theta + (Math.PI * 2) / rings
      const a = x + Math.cos(theta) * radius,
        b = z - Math.sin(theta) * radius
      const c = x + Math.cos(next) * radius,
        d = z - Math.sin(next) * radius
      walls[2].face(
        [a, 0.2, b],
        [c, 0.2, d],
        [c, height, d],
        [a, height, b],
        0xcee5f1,
        0.25,
        Math.round(height / 3) / 8,
        0.5,
      )
      for (let k = walls[2].uv.length - 8; k < walls[2].uv.length; k += 2) walls[2].uv[k] += j / 4
      city.box(a, 0.2, b, 0.34, height, 0.34, white)
    }
    for (let i = 0; i <= height; i += 6) city.cylinder(x, i + 0.2, z, radius + 0.4, 0.44, white, rings)
    city.cylinder(x, height + 0.6, z, radius - 1, 0.24, 0xd6d8d6, rings)
    city.cylinder(x, height + 0.8, z, radius * 0.65, 2.5, stone, rings)
    city.cylinder(x, height + 3.3, z, radius * 0.68, 0.28, white, rings)
    city.cylinder(x, height + 3.5, z, radius * 0.37, 0.15, metal, rings)
    city.cylinder(x, height + 3.6, z, 0.33, 7, white, 6, 0.08)
    lamps.cylinder(x, height + 10.6, z, 0.24, 0.45, 0xff6142, 8)
    shadow(x, z, 3.5 * radius, 3.5 * radius)
  }

  function landmark(x, z, round) {
    if (round) {
      tower(x - 4, z, 42, 10.7)
      tower(x + 9, z + 9, 18, 6.3)
      tower(x + 8, z - 10, 24, 6.2)
    } else {
      building(x, z, 30, 28, 2, 1)
      building(x - 6, z - 4, 14, 18, 13, 2, 6.9)
      building(x + 7, z, 11, 21, 9, 3, 6.9)
      building(x - 4, z + 9, 17, 7, 5, 0, 6.9)
      city.box(x - 6, 47.7, z - 4, 9, 2, 10, white)
      city.cylinder(x - 6, 49.7, z - 4, 0.48, 9, metal, 6, 0.11)
    }
    for (let j = -2; j <= 2; j++) {
      tree(x + j * 7, z + 17)
      tree(x - 17, z + j * 7)
    }
  }

  function park(x, z) {
    city.plane(x, 0.25, z, 35, 35, grass)
    for (const angle of [-Math.PI / 4, Math.PI / 4]) city.plane(x, 0.265, z, 48, 2, 0xf5efd9, angle)
    if (x === -25 && z === 25) {
      city.cylinder(x, 0.27, z, 8, 0.06, stone, 24)
      city.cylinder(x, 0.33, z, 5.8, 0.54, white, 24)
      city.cylinder(x, 0.88, z, 5.2, 0.06, 0x74c6d9, 24)
      pools.plane(x, 0.96, z, 13, 13, 0x38f8ff)
      city.cylinder(x, 0.94, z, 1.3, 1.4, white, 12, 0.64)
      city.cylinder(x, 2.34, z, 1.75, 0.45, white, 16, 2)
    } else if (x > 80 || z > 100) {
      city.plane(x, 0.28, z, 31, 32, grass)
      for (const side of [-1, 1]) {
        const center = x + side * 7
        city.plane(center, 0.29, z, 13.5, 27, 0x509e8b)
        city.plane(center, 0.3, z, 10, 22, 0x71b0c4)
        for (const s of [-1, 1]) {
          for (const off of [4, 5]) city.plane(center + off * s, 0.32, z, 0.17, 22, white)
          city.plane(center, 0.32, z + 11 * s, 10, 0.16, white)
          city.plane(center, 0.32, z + 6 * s, 8, 0.15, white)
        }
        city.plane(center, 0.32, z, 0.17, 12, white)
        city.box(center, 0.32, z, 11, 1, 0.12, white)
      }
    } else {
      city.plane(x, 0.28, z, 27, 27, grass)
      for (const [a, b, r] of [
        [-3, 2, 7],
        [3, -3, 6],
        [6, 3, 4],
      ]) {
        city.cylinder(x + a, 0.29, z + b, r + 0.5, 0.1, stone, 15)
        city.cylinder(x + a, 0.39, z + b, r, 0.09, 0x76c5cd, 15)
      }
      for (const s of [-1, 1]) {
        tree(x - 9, z + s * 8, 1.3)
        tree(x + s * 8, z + 9, 1.2)
      }
      city.box(x - 2, 0.5, z, 2, 0.43, 14, 0xc69570)
    }
    for (let i = 0; i < 4; i++) {
      const sign = i % 2 === 0 ? 1 : -1
      for (let j = -2; j <= 2; j++) {
        const u = j * 4.2,
          v = sign * rand(12, 16)
        tree(x + (i < 2 ? u : v), z + (i < 2 ? v : u), rand(1, 1.42))
      }
      city.box(
        x + (i < 2 ? 0 : sign * 8),
        0.3,
        z + (i < 2 ? sign * 8 : 0),
        i < 2 ? 3 : 1,
        0.6,
        i < 2 ? 1 : 3,
        0xbb926a,
      )
    }
  }

  function station(s) {
    const [x, z] = bay(s),
      side = s.dz
    city.plane(x, 0.26, z, 15, 11, 0xbac4c6)
    for (let i = 0; i < 4; i++) {
      const p = x + (i - 1.5) * 3.45
      city.plane(p, 0.275, z + side, 3.19, 5.5, 0x83c6b1)
      city.box(p, 0.28, z + side * 4.4, 1.22, 2.32, 0.64, white)
      city.box(p, 1.1, z + side * 4.4, 0.86, 1.22, 0.68, 0x263947)
      city.box(p, 2.32, z + side * 4.4, 1, 0.17, 0.73, 0x00ff9a)
    }
    for (const j of [-1, 1]) city.box(x + j * 5, 0.26, z + side * 5, 0.35, 4, 0.36, metal)
    city.box(x, 4.26, z + side * 4.3, 15, 0.43, 3.6, 0x36546c)
    city.box(x, 4.7, z + side * 4.3, 15, 0.22, 3.6, 0xffffff)
    for (let i = -3; i <= 3; i++) city.plane(x + i * 2, 4.93, z + side * 4.3, 1.9, 2.96, 0x4476ae)
    city.plane(x, 0.265, z - side * 6, 5, 3, 0xbac4c6)
  }

  // Promenades run along both banks. Only the odd-numbered streets cross the canal.
  street.plane(0, -2.1, 0, 1000, 1000, 0x60bed0)
  for (const center of [-353, 503]) street.plane(center, 0, 0, 820, 1300, road)
  for (const side of [-1, 1]) {
    const bank = 75 + side * 15.5
    city.box(bank, -2.1, 0, 5, 2.31, 1250, stone)
    city.box(bank - side * 2.3, 0.21, 0, 0.42, 0.44, 1250, white)
    for (let i = -12; i <= 12; i++) {
      const along = i * 20
      lamp(bank - side * 1.84, along, 0, 1)
      const waterX = bank - side * 4
      pools.plane(waterX, -2.025, along, 15, 8, 0xb47647)
      for (let n = 0; n < 21; n++) {
        const distance = n * 0.32
        const ripple = Math.sin(n * 12.35 + along)
        const glimmer = 0.5 + Math.sin(n * 38.7 + along) * 0.28
        const color = new T.Color(0xffb965).multiplyScalar((1 - n / 21) * glimmer)
        glints.plane(waterX - side * distance, -1.99, along + 1 + ripple, 0.17, 0.45 + glimmer * 1.6, color)
      }
    }
    for (let i = -46; i < 46; i++) if (Math.abs((i * 6) % 100) < 41) tree(bank + side * 0.8, i * 6, 0.82)
  }
  for (let i = 0; i < 550; i++)
    street.plane(
      rand(62, 88),
      -2.06,
      rand(-290, 290),
      rand(0.08, 0.3),
      rand(1, 5),
      pick([0x9ddde6, 0xade2ed, 0x78c8d9]),
    )
  const mark = 0xf9f8ec
  for (let i = -6; i <= 6; i++) {
    const pos = i * 50
    if (bridge(i)) {
      city.box(75, -0.94, pos, 40, 0.93, 13.6, 0xb9bdc2)
      street.plane(75, 0.005, pos, 40, 10, road)
      for (const sign of [-1, 1]) {
        city.box(75, 0, pos + sign * 5.88, 40, 0.21, 1.82, stone)
        city.box(75, 0.21, pos + sign * 6.68, 40, 0.54, 0.28, white)
        for (const dx of [-10, 10]) lamp(75 + dx, pos + sign * 5.73, 0, -sign)
        lamps.box(75, 0.15, pos + sign * 6.86, 38, 0.12, 0.08, 0xffc579)
        pools.plane(75, -2.04, pos + sign * 7.6, 36, 7, 0xff8135)
        for (let t = -1; t <= 1; t++) city.box(75 + 12 * t, -2.1, pos, 0.9, 1.4, 12, metal)
      }
    }
    for (let j = -6; j <= 6; j++) {
      const x = i * 50,
        z = j * 50
      const span = i !== 1 || bridge(j)
      const west = i !== 2 || bridge(j)
      for (let k = -4; k <= 4; k++) {
        if (span) street.plane(x + 25 + k * 3.88, 0.034, z, 2, 0.18, mark)
        street.plane(x, 0.031, z + 25 + k * 3.88, 0.18, 2, mark)
      }
      for (const s of [-1, 1]) {
        if (span) street.plane(x + 25, 0.027, z + s * 4.55, 39, 0.13, mark)
        street.plane(x + s * 4.55, 0.026, z + 25, 0.13, 39, mark)
        if (Math.abs(i) > 4 || Math.abs(j) > 4) continue
        for (let k = -4; k <= 4; k++) {
          if (s > 0 ? span : west) street.plane(x + s * 6.16, 0.03, z + k * 0.95, 2, 0.48, mark)
          street.plane(x + k * 0.95, 0.03, z + s * 6.16, 0.48, 2, mark)
        }
      }
      if (i === 1) continue
      const cx = x + 25,
        cz = z + 25
      city.box(cx, 0, cz, 40, ground, 40, curb)
      city.plane(cx, 0.225, cz, 39, 39, stone)
      for (const sign of [-1, 1]) {
        lamp(cx + sign * 18.94, cz - sign * 11, sign, 0)
        lamp(cx - sign * 11, cz - sign * 18.94, 0, -sign)
      }
      if (Math.abs(i + 0.5) > 4.5 || Math.abs(j + 0.5) > 4.5) {
        const h = rand(7, 30)
        const saved = seed
        for (const side of [-1, 1]) {
          building(cx + side * 8, cz, 14, 26, Math.ceil(h / 4) + (side > 0 ? 1 : 0), 0)
          for (const j of [-1, 1]) tree(cx + side * 13, cz + j * 16)
        }
        seed = saved
        continue
      }
      const site = stations.find((s) => {
        const [a, b] = bay(s)
        return Math.abs(cx - a) < 24 && Math.abs(cz - b) < 24
      })
      if (['-1,0', '0,-2', '-3,-2', '2,1', '-2,2', '0,3'].includes([i, j].join())) {
        park(cx, cz)
        continue
      }
      if ((i === -1 && j === -1) || (i === 0 && j === 2) || (i === 2 && j === -3) || (i === -3 && j === 1)) {
        landmark(cx, cz, i === -1 || i === 2)
        continue
      }
      const low = ['-1,1', '0,0', '0,-1', '1,-1', '-1,2'].includes([i, j].join())
      const big = !site && !low && random() < 0.36
      const rows = big ? 1 : 2
      for (let a = 0; a < 2; a++)
        for (let b = 0; b < rows; b++) {
          const xx = cx + (a - 0.5) * 16.7,
            zz = big ? cz : cz + (b - 0.5) * 16.7
          if (site && Math.abs(xx - bay(site)[0]) < 12 && Math.abs(zz - bay(site)[1]) < 12) {
            station(site)
            continue
          }
          const style = pick([0, 1, 2, 3])
          const height = low ? pick([1, 2, 2, 3]) : big ? pick([5, 7, 9, 10]) : pick([2, 3, 4, 5, 5, 6, 7])
          building(xx, zz, rand(12, 16), big ? rand(24, 31) : rand(12, 16), height, style)
        }
      for (const side of [-1, 1]) {
        for (let k = -1; k <= 1; k++) {
          const p = cx + k * 13,
            q = cz + side * 17.8
          if (!site || Math.abs(bay(site)[0] - p) > 5 || Math.abs(bay(site)[1] - q) > 10) tree(p, q, 1.02)
          if (!site && random() < 0.84) tree(cx + side * 17.8, cz + k * 10, 0.98)
        }
      }
    }
  }

  const detailSeed = seed
  // Continue the waterfront beyond the interactive district.
  for (let i = -10; i <= 10; i++)
    for (let j = -10; j <= 10; j++) {
      if ((Math.abs(i) <= 6 && Math.abs(j) <= 6) || i === 1) continue
      const cx = i * 50 + 25,
        cz = j * 50 + 25
      city.box(cx, 0, cz, 40, 0.22, 40, curb)
      for (const side of [-1, 1]) {
        const height = rand(6, 29)
        city.box(cx + side * 8, 0.22, cz, 14, height, 30, stone)
        city.box(cx + side * 8, height + 0.22, cz, 10, 1.8, 14, white)
      }
    }

  seed = detailSeed
  const add = (mesh, cast = true) => {
    mesh.castShadow = cast
    mesh.receiveShadow = true
    scene.add(mesh)
    return mesh
  }
  add(street.mesh(), false)
  add(city.mesh())
  const facades = walls.map((m, i) =>
    add(
      m.mesh({
        map: facade(i, random),
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
    ),
  )
  const windowSeed = seed
  facades.forEach((mesh, i) => {
    mesh.material.emissiveMap = facade(i, random, true)
    mesh.material.emissive.set(0xffffff)
    mesh.material.emissiveIntensity = 0
  })
  seed = windowSeed

  // Batch the luminous fixtures and light pools so they share the static city cache.
  const evening = new T.Group()
  scene.add(evening)
  const radial = canvasTexture(128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [r, a] of [
      [0, 1],
      [0.15, 0.86],
      [0.35, 0.5],
      [0.68, 0.12],
      [1, 0],
    ]) {
      g.addColorStop(r, 'rgba(255,255,255,' + a + ')')
    }
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
  })
  const glow = { transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }
  evening.add(lamps.mesh({ fog: false }, true))
  // The canal shimmers independently of the cached streets.
  const reflections = glints.mesh({ ...glow, opacity: 0.86 }, true)
  reflections.layers.set(1)
  scene.add(reflections)
  const lightPools = pools.mesh({ ...glow, map: radial }, true)
  evening.add(lightPools)

  const flare = canvasTexture(128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#fffefa')
    g.addColorStop(0.095, '#fff4b8')
    g.addColorStop(0.18, 'rgba(255,192,88,.83)')
    g.addColorStop(0.43, 'rgba(255,144,48,.22)')
    g.addColorStop(1, 'rgba(255,120,40,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
  })
  const points = new T.BufferGeometry()
  points.setAttribute('position', new T.Float32BufferAttribute(halos, 3))
  const bulbs = new T.Points(points, new T.PointsMaterial({ ...glow, map: flare, sizeAttenuation: false }))
  bulbs.onBeforeRender = (renderer, scene, camera) => {
    // In the static render target Three does not apply the display pixel ratio.
    const pixels = renderer.getRenderTarget()?.height ?? renderer.domElement.clientHeight
    bulbs.material.size = (7.1 * pixels) / (camera.top - camera.bottom)
  }
  evening.add(bulbs)
  const soft = canvasTexture(128, (ctx, size) => {
    const gradient = ctx.createRadialGradient(64, 64, 4, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(26,42,61,.42)')
    gradient.addColorStop(0.48, 'rgba(26,42,61,.24)')
    gradient.addColorStop(1, 'rgba(26,42,61,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  })
  scene.add(shadows.mesh({ map: soft, transparent: true, depthWrite: false }, true))
  const crowns = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 0),
    new T.MeshLambertMaterial({ flatShading: true }),
    leaves.length,
  )
  const dummy = new T.Object3D()
  leaves.forEach(({ x, y, z, r, h, c }, i) => {
    dummy.position.set(x, y, z)
    dummy.scale.set(r, h, r)
    dummy.rotation.set(rand(-0.24, 0.24), rand(0, 6), rand(-0.22, 0.22))
    dummy.updateMatrix()
    crowns.setMatrixAt(i, dummy.matrix)
    crowns.setColorAt(i, new T.Color(c))
  })
  add(crowns)

  for (let i = 0; i < 4; i++) {
    const m = new Model()
    m.box(0, 0, 0, 2.65, 0.82, 7.6, white)
    m.box(0, 0.82, -0.37, 2.3, 0.86, 3.63, 0x607681)
    m.box(0, 1.68, -0.37, 2.57, 0.24, 3.83, white)
    m.plane(0, 0.04, -7, 2.3, 6, 0xc2edf0)
    const boat = add(m.mesh(), false)
    boat.layers.set(1)
    boat.position.set(i % 2 ? 69 : 81, -2, i * 103)
    boats.push(boat)
  }
  const paint = [0xfffefa, 0xf6f6f5, 0x55616b, 0x85959e, 0xf5ba50, 0xbed0db, 0xe57a61]
  const fleet = new T.InstancedMesh(
    vehicle(white).geometry,
    new T.MeshLambertMaterial({ vertexColors: true }),
    80,
  )
  for (let i = 0; i < fleet.count; i++) {
    const lane = (i % 9) - 4,
      across = i % 2 === 0
    const side = i % 4 < 2 ? -1 : 1
    const color = pick(paint)
    cars.push({ lane, side, across, offset: rand(0, 490), speed: rand(4, 8) })
    fleet.setColorAt(i, new T.Color(color))
  }
  add(fleet, false)
  fleet.layers.set(1)
  // Match each parked vehicle to the corresponding port in the simulation.
  const parked = new T.InstancedMesh(fleet.geometry, fleet.material, 20)
  parked.layers.set(1)
  parked.frustumCulled = false
  fleet.frustumCulled = false
  scene.add(parked)
  const lights = new Model()
  for (const sign of [-1, 1]) {
    lights.box(0.54 * sign, 0.72, 2.21, 0.62, 0.22, 0.19, 0xfff8cb)
    lights.box(0.54 * sign, 0.72, -2.27, 0.62, 0.21, 0.19, 0xff4422)
  }
  const beams = new Model()
  beams.plane(0, 0.09, 4.3, 4.5, 8, 0xffe7af)
  beams.plane(0, 0.08, -2.7, 3.3, 3.5, 0xff3020)
  const movingLights = new T.Group()
  for (const source of [
    lights.mesh({ fog: false }, true),
    beams.mesh({ ...glow, map: radial, opacity: 0.42 }, true),
  ]) {
    const instances = new T.InstancedMesh(source.geometry, source.material, fleet.count)
    instances.instanceMatrix = fleet.instanceMatrix
    instances.frustumCulled = false
    instances.layers.set(1)
    movingLights.add(instances)
  }
  scene.add(movingLights)

  function setStreetLighting(intensity) {
    const enabled = intensity > 0
    lightPools.material.opacity = 0.57 * intensity
    bulbs.material.opacity = Math.sqrt(intensity)
    evening.visible = movingLights.visible = reflections.visible = enabled
    for (const mesh of facades) mesh.material.emissiveIntensity = 0.93 * intensity
  }

  let closures,
    blocked = []
  function animateTraffic(time, sim) {
    reflections.position.z = 0.16 * Math.sin(time * 2.8)
    reflections.material.opacity = 0.78 + 0.14 * Math.sin(time * 3.1)
    if (sim.closed !== closures) {
      closures = sim.closed
      blocked = [...closures].map((key) => key.split('|').map((id) => id.split(',').map(Number)))
    }
    let count = 0
    for (const station of sim.stations) {
      const [x, z] = bay(station)
      station.ports.forEach((car, port) => {
        if (
          !car ||
          car === sim.car ||
          (sim.phase === 'done' && sim.trip.station === station && port === sim.car.port)
        )
          return
        dummy.position.set(x + (port - 1.5) * 3.45, 0.29, z + station.dz)
        dummy.rotation.set(0, station.dz > 0 ? 0 : Math.PI, 0)
        dummy.scale.setScalar(0.97)
        dummy.updateMatrix()
        parked.setMatrixAt(count, dummy.matrix)
        parked.setColorAt(count++, new T.Color(paint[Number(car.id.slice(3)) % paint.length]))
      })
    }
    parked.count = count
    parked.instanceMatrix.needsUpdate = true
    if (parked.instanceColor) parked.instanceColor.needsUpdate = true
    cars.forEach(({ lane, side, across, offset, speed }, i) => {
      const pos = (((time * speed + offset) % 500) - 250) * side
      const line = lane * 50 + (across ? -1 : 1) * side * 2.55
      const isClosed = blocked.some(([[x, z], [a, b]]) =>
        across ? z === b && z === lane : x === a && x === lane,
      )
      const hide = isClosed || (across && !bridge(lane) && pos > 53 && pos < 97)
      dummy.position.set(across ? pos : line, hide ? -6 : 0.06, across ? line : pos)
      dummy.rotation.set(0, across ? (side * Math.PI) / 2 : side < 0 ? Math.PI : 0, 0)
      dummy.scale.setScalar(0.92)
      dummy.updateMatrix()
      fleet.setMatrixAt(i, dummy.matrix)
    })
    fleet.instanceMatrix.needsUpdate = true
    boats.forEach((boat, i) => (boat.position.z = ((time * 2.4 + 103 * i) % 400) - 200))
  }
  return { animateTraffic, setStreetLighting }
}
