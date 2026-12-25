import * as T from 'three'
import { buildCity } from './city'
import { point, bay, stations, origins } from './network'
import { canvasTexture, vehicle, Model } from './models'

const clamp = T.MathUtils.clamp
const vec = (p, h = 0.4) => new T.Vector3(p[0], h, p[1])
const blue = 0x1255ff

// Round corners at junctions and retain the road graph's arrival times.
function pathFor(trip, options) {
  const points = trip.nodes.map((id) => vec(point(id)))
  const times = [...trip.times]
  const target = vec(bay(trip.station))
  const driveway = new T.Vector3(target.x, 0.4, points.at(-1).z)
  // The entrance can be just before the destination junction.
  if (points.length > 1 && points.at(-2).distanceTo(driveway) < 50) {
    points.pop()
    points.push(driveway)
  } else {
    points.push(driveway)
    times.push(trip.minutes - 0.4)
  }
  points.push(target)
  times.push(trip.minutes)
  const path = new T.CurvePath()
  const distances = [0]
  let previous = points[0]
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i]
    const a = p.clone().lerp(points[i - 1], 5 / p.distanceTo(points[i - 1]))
    const b = p.clone().lerp(points[i + 1], 5 / p.distanceTo(points[i + 1]))
    path.add(new T.LineCurve3(previous, a))
    const corner = new T.QuadraticBezierCurve3(a, p, b)
    path.add(corner)
    distances.push(path.getLength() - corner.getLength() / 2)
    previous = b
  }
  path.add(new T.LineCurve3(previous, target))
  distances.push(path.getLength())

  // Fan out on shared streets and blend the lanes before each turn.
  const lanes = points.slice(1).map((_, i) => {
    const sharing =
      i + 1 < trip.nodes.length ? options.filter((o) => o.nodes[i + 1] === trip.nodes[i + 1]) : [trip]
    const pitch = Math.min(3.65, 9 / sharing.length)
    return { offset: (sharing.indexOf(trip) - (sharing.length - 1) / 2) * pitch, width: pitch - 0.35 }
  })
  const length = path.getLength()
  function sample(distance) {
    const i = Math.max(0, distances.findIndex((d) => d >= distance) - 1)
    const lane = lanes[i] || lanes.at(-1)
    const p = path.getPoint(distance / length)
    const tangent = path.getTangent(distance / length)
    const side = new T.Vector3(tangent.z, 0, -tangent.x)
    const nearStart = distance - distances[i] < distances[i + 1] - distance
    const joint = nearStart ? i : i + 1
    const adjacent = lanes[nearStart ? i - 1 : i + 1] || { offset: 0, width: lane.width }
    const blend =
      (1 - T.MathUtils.smoothstep(Math.abs(distance - distances[joint]), 0, 9)) * (joint === 0 ? 1 : 0.5)
    const width = T.MathUtils.lerp(lane.width, adjacent.width, blend)
    p.addScaledVector(side, T.MathUtils.lerp(lane.offset, adjacent.offset, blend))
    return { p, side, width, tangent }
  }
  return {
    length,
    sample,
    at(minute) {
      const t = clamp(minute, 0, trip.minutes)
      const i = Math.max(
        1,
        times.findIndex((v) => v >= t),
      )
      const fraction = (t - times[i - 1]) / (times[i] - times[i - 1])
      return sample(T.MathUtils.lerp(distances[i - 1], distances[i], fraction))
    },
  }
}

function ribbon(path, scale) {
  const geometry = new T.BufferGeometry()
  const positions = [],
    uvs = [],
    indices = []
  const segments = Math.ceil(path.length * 1.5)
  for (let i = 0; i <= segments; i++) {
    const distance = path.length * (i / segments)
    const { p, side, width } = path.sample(distance)
    for (const sign of [-1, 1]) {
      positions.push(
        ...p
          .clone()
          .addScaledVector(side, (sign * width * scale) / 2)
          .toArray(),
      )
      uvs.push((1 + sign) * 0.5, distance / 15)
    }
    const k = i * 2
    if (i < segments) indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
  }
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  return geometry
}

function searchWave(scene) {
  const traces = []
  return {
    reset(trip) {
      for (const { line } of traces) {
        scene.remove(line)
        line.geometry.dispose()
        line.material.dispose()
      }
      traces.length = 0
      if (!trip) return
      const max = trip.exploration.at(-1)?.cost || 1
      for (const edge of trip.exploration) {
        const a = vec(point(edge.from)),
          b = vec(point(edge.to))
        const material = new T.MeshBasicMaterial({ color: 0x257aff, transparent: true, depthWrite: false })
        const line = new T.Mesh(new T.PlaneGeometry(1.7, 1), material)
        line.rotation.order = 'YXZ'
        line.rotation.x = -Math.PI / 2
        line.rotation.y = Math.atan2(b.x - a.x, b.z - a.z)
        line.layers.set(1)
        traces.push({ line, a, b, delay: (edge.cost / max) * 0.64 })
        scene.add(line)
      }
    },
    animate(t) {
      for (const { line, a, b, delay } of traces) {
        const elapsed = t - delay
        line.visible = elapsed > 0 && elapsed < 0.75
        if (!line.visible) continue
        const portion = Math.min(elapsed * 5, 1)
        line.scale.y = 50 * portion
        line.position.lerpVectors(a, b, portion * 0.5)
        line.material.opacity = 0.8 * (1 - elapsed / 0.75)
      }
    },
  }
}

function routeModel(scene) {
  const wave = searchWave(scene)
  const chevron = canvasTexture(128, (ctx) => {
    ctx.strokeStyle = 'white'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 28
    ctx.beginPath()
    ctx.scale(1, 0.22)
    ctx.translate(0, 227)
    ctx.moveTo(17, 93)
    ctx.lineTo(64, 40)
    ctx.lineTo(111, 93)
    ctx.stroke()
  })
  chevron.anisotropy = 8
  chevron.wrapT = T.RepeatWrapping
  let routes = []
  let shown = true
  function makeRoute(option, sim) {
    const main = option === sim.trip
    const path = pathFor(option, sim.options)
    const group = new T.Group()
    scene.add(group)
    const layers = []
    function stripe(scale, height, color, properties = {}) {
      const material = new T.MeshBasicMaterial({
        color,
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        ...properties,
      })
      const mesh = new T.Mesh(ribbon(path, scale), material)
      mesh.renderOrder = (main ? 7 : 2) + layers.length
      mesh.position.y = height
      layers.push(mesh)
      group.add(mesh)
    }
    stripe(1.19, 0, 0xffffff)
    stripe(1, 0.04, option.color)
    stripe(0.84, 0.08, 0xffffff, { map: chevron })
    stripe(0.94, 0.12, option.color, { depthTest: false })
    let ghost, locator
    if (!main) {
      ghost = vehicle(option.color)
      ghost.material.transparent = true
      ghost.material.opacity = 0.68
      ghost.material.depthWrite = false
      ghost.material.emissive.set(option.color)
      ghost.material.emissiveIntensity = 0.105
      ghost.renderOrder = 15
      ghost.scale.setScalar(1.74)
      group.add(ghost)
      locator = new T.Mesh(
        new T.RingGeometry(4.8, 5.9, 36),
        new T.MeshBasicMaterial({
          color: option.color,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          opacity: 0.95,
        }),
      )
      locator.rotation.x = -Math.PI / 2
      locator.renderOrder = 14
      group.add(locator)
      // Keep a faint silhouette when the route passes behind a tall facade.
      const silhouette = new T.Mesh(
        ghost.geometry,
        new T.MeshBasicMaterial({
          color: option.color,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
          depthTest: false,
        }),
      )
      silhouette.renderOrder = 16
      ghost.add(silhouette)
    }
    group.traverse((obj) => obj.layers.set(1))
    let intensity = 1
    return {
      group,
      update(reveal, dt) {
        const elapsed = sim.phase === 'ready' ? 0 : sim.time - sim.departure
        const pose = path.at(elapsed)
        const dim = !main && sim.phase !== 'ready'
        intensity = T.MathUtils.damp(intensity, dim ? 0.31 : 1, 6, dt)
        layers.forEach((mesh, i) => {
          const count = mesh.geometry.index.count
          mesh.geometry.setDrawRange(0, 6 * Math.ceil((count * reveal) / 6))
          mesh.material.opacity = intensity * [0.85, 1, 0.92, 0.23][i]
        })
        if (ghost) {
          ghost.visible = sim.phase !== 'ready'
          ghost.position.copy(pose.p)
          ghost.position.y = 0.69
          locator.position.copy(ghost.position)
          locator.visible = ghost.visible && elapsed < option.minutes
          ghost.rotation.y = Math.atan2(pose.tangent.x, pose.tangent.z)
          ghost.scale.setScalar(elapsed >= option.minutes ? 1.18 : 1.74)
        }
        return pose
      },
    }
  }
  const car = vehicle(0x0042e9)
  car.scale.setScalar(1.8)
  scene.add(car)
  const runningLights = new Model()
  for (const side of [-1, 1]) {
    runningLights.box(side * 0.54, 0.75, 2.21, 0.63, 0.18, 0.2, 0xe7faff)
    runningLights.box(side * 0.54, 0.76, -2.25, 0.62, 0.18, 0.16, 0xff4932)
  }
  const headlights = runningLights.mesh({}, true)
  car.add(headlights)
  function disc(inside, outside, color, opacity = 1) {
    const ring = new T.Mesh(
      new T.RingGeometry(inside, outside, 64),
      new T.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }),
    )
    ring.rotation.x = -Math.PI / 2
    scene.add(ring)
    ring.renderOrder = 7
    return ring
  }
  const halo = disc(0, 7.4, blue, 0.28),
    pulse = disc(6.9, 7.3, blue),
    rim = disc(5.6, 6.1, 0xffffff)
  let last,
    reveal = 0,
    parking = 0,
    searchTime = 0
  return {
    car,
    show(visible) {
      if (visible && !shown) reveal = 0
      shown = visible
    },
    update(sim, time, dt) {
      const trip = sim.trip
      if (last !== sim.options) {
        searchTime = last ? 0 : 2
        wave.reset(last ? trip : null)
        last = sim.options
        reveal = 0
        for (const { group } of routes) {
          scene.remove(group)
          group.traverse((obj) => {
            obj.geometry?.dispose()
            obj.material?.dispose()
          })
        }
        routes = sim.options.map((option) => makeRoute(option, sim))
      }
      searchTime += dt
      wave.animate(shown ? searchTime : 9)
      if (trip) {
        if (searchTime > 0.47 || sim.running) reveal = Math.min(1, reveal + dt)
        chevron.offset.y = -time * 0.43
        routes.forEach((route, i) => {
          route.group.visible = shown
          const { p, tangent } = route.update(1 - (1 - reveal) ** 3, dt)
          if (sim.options[i] === trip) {
            car.position.copy(p)
            car.rotation.y = Math.atan2(tangent.x, tangent.z)
          }
        })
      } else car.position.copy(vec(point(sim.origin)))
      headlights.visible = (sim.light === 'Evening' || sim.light === 'Sunset') && sim.phase === 'driving'
      const atBay = sim.phase === 'charging' || sim.phase === 'done'
      parking = atBay ? Math.min(1, parking + dt * 1.2) : 0
      const side = trip?.station.dz
      if (atBay) {
        const offset = (sim.car.port - 1.5) * 3.45
        const ease = parking * parking * (3 - 2 * parking)
        car.position.x += offset * ease
        car.position.z += side * ease
        car.rotation.y =
          (side > 0 ? 0 : Math.PI) + Math.sin(parking * Math.PI) * side * Math.sign(offset) * 0.5
      } else if (sim.phase === 'waiting') {
        car.position.z -= side * 4.5
      }
      car.scale.setScalar(1.8 - 0.66 * clamp((sim.progress - 0.94) / 0.06, 0, 1))
      car.position.y = 0.65 - 0.34 * parking
      const color = atBay ? 0x04c68b : blue
      halo.material.color.set(color)
      pulse.material.color.set(color)
      const phase = (time * 0.72) % 1
      for (const ring of [pulse, halo, rim]) ring.position.copy(car.position)
      pulse.scale.setScalar(1 + phase * 0.66)
      pulse.material.opacity = (1 - phase) * 0.88
      rim.position.y += 0.01
    },
  }
}

// An idle camera only needs to redraw moving objects. Cache the city's color
// and depth together so cars still disappear behind buildings and trees.
function cityCache(renderer, scene, camera) {
  const target = new T.WebGLRenderTarget(1, 1, {
    samples: 4,
    depthTexture: new T.DepthTexture(1, 1),
    colorSpace: T.SRGBColorSpace,
  })
  const backdrop = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { base: { value: target.texture }, depth: { value: target.depthTexture } },
      vertexShader: `
      varying vec2 screen;
      void main() {
        screen=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
      fragmentShader: `
      varying vec2 screen;
      uniform sampler2D base;
      uniform sampler2D depth;
      void main() {
        gl_FragColor=texture2D(base,screen);
        gl_FragDepth=texture2D(depth,screen).r;
        #include <colorspace_fragment>
      }`,
    }),
  )
  backdrop.frustumCulled = false
  backdrop.renderOrder = -10
  backdrop.layers.set(1)
  scene.add(backdrop)
  let cached = false
  return {
    invalidate() {
      cached = false
    },
    render(settled) {
      backdrop.visible = false
      const { width, height } = renderer.domElement
      if (!settled) {
        cached = false
        camera.layers.enableAll()
      } else {
        if (!cached || width !== target.width || height !== target.height) {
          target.setSize(width, height)
          camera.layers.set(0)
          renderer.setRenderTarget(target)
          renderer.render(scene, camera)
          renderer.setRenderTarget(null)
          cached = true
        }
        camera.layers.set(1)
        backdrop.visible = true
      }
      renderer.render(scene, camera)
    },
    dispose() {
      target.dispose()
    },
  }
}

export function createMap(container, simRef, tick, setFlat) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })

  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const canvas = renderer.domElement
  container.prepend(canvas)
  const scene = new T.Scene()
  scene.background = new T.Color(0xe1e8ec)
  scene.fog = new T.Fog(0xf1f6fc, 452, 710)
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1000)
  const sky = new T.HemisphereLight(0xd9e7ff, 0xf9e4d1, 1.58)
  const sun = new T.DirectionalLight()
  const lighting = {
    Morning: [-186, 172, 84, 0xffebce, 2.56, 1.6],
    Noon: [-70, 250, 70, 0xfffaf3, 1.94, 1.85],
    Evening: [-190, 85, -120, 0xff967c, 0.55, 0.76],
    Sunset: [214, 96, 42, 0xffac63, 3.42, 1.48],
  }
  let light
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -293, right: 293, top: 293, bottom: -293, near: 0.1, far: 620 })
  sun.shadow.mapSize.set(4096, 4096)
  sun.shadow.bias = -0.00016
  sun.shadow.normalBias = 0.08
  scene.add(sky, sun)
  const { animateTraffic, setStreetLighting } = buildCity(scene)
  const dynamic = new T.Group()
  scene.add(dynamic)
  const route = routeModel(dynamic)
  dynamic.traverse((obj) => obj.layers.set(1))
  sky.layers.enable(1)
  sun.layers.enable(1)
  const cache = cityCache(renderer, scene, camera)
  const markers = stations.map((s) => ({ el: container.querySelector('#pin-' + s.id), pos: vec(bay(s), 2) }))
  const carPin = container.querySelector('#carpin')
  const compass = document.querySelector('#compass')
  const blocks = new T.Group()
  scene.add(blocks)
  function barriers(closed) {
    for (const m of [...blocks.children]) {
      blocks.remove(m)
      m.geometry.dispose()
      m.material.dispose()
    }
    for (const key of closed) {
      const [a, b] = key.split('|').map(point)
      const m = new Model()
      m.box(0, 0.1, 0, 9, 1.1, 0.9, 0xef432e)
      for (let j = -4; j <= 4; j += 2) m.box(j, 0.14, 0, 0.95, 1.14, 1, 0xfffbfa)
      const mesh = m.mesh()
      mesh.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2)
      if (a[1] === b[1]) mesh.rotation.y = Math.PI / 2
      mesh.layers.set(1)
      blocks.add(mesh)
    }
  }
  const initial = { x: 0, z: 0, yaw: 0.47, pitch: 0.7, zoom: 1 }
  const desired = { ...initial },
    view = { ...initial, zoom: 0.91 }
  let width,
    height,
    follow = false,
    stamp = 0
  // Space covered by panels. The city is framed in what is left.
  let insets = () => ({ left: 0, right: 0, top: 0, bottom: 0 })
  let free = { width: 1, height: 1 }
  function resize() {
    width = container.clientWidth
    height = container.clientHeight
    const mobile = width < 760
    const { left, right, top, bottom } = insets(width, height)
    free = { width: width - left - right, height: height - top - bottom }
    desired.ox = (left - right) / 2
    desired.oy = (top - bottom) / 2
    desired.span = Math.max(229, (319 * height) / free.width)
    if (mobile) {
      desired.span = Math.max((328 * height) / width, 280)
      initial.yaw = 0.16
      initial.pitch = 0.87
    } else {
      initial.yaw = 0.47
      initial.pitch = 0.7
    }
    const ratio = Math.min(devicePixelRatio, 1.65, Math.sqrt(3200000 / (width * height)))
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height)
    stamp++
  }
  const observer = new ResizeObserver(resize)
  observer.observe(container)
  resize()
  Object.assign(desired, initial)
  Object.assign(view, desired, { zoom: 0.91 })
  function fly(x, z, zoom) {
    follow = false
    Object.assign(desired, { x, z, zoom })
  }
  function reset() {
    follow = false
    Object.assign(desired, initial)
  }
  function zoom(by) {
    desired.zoom = clamp(desired.zoom * by, 0.66, 3.6)
  }
  function framePoints(pts, picking = false) {
    reset()
    if (picking) {
      desired.pitch = 1.13
      desired.yaw = 0.06
    }
    const c = Math.cos(desired.yaw),
      s = Math.sin(desired.yaw)
    const xs = pts.map((p) => p.x * c - p.z * s)
    const zs = pts.map((p) => p.x * s + p.z * c)
    const x = (Math.min(...xs) + Math.max(...xs)) / 2
    const z = (Math.min(...zs) + Math.max(...zs)) / 2
    const w = Math.max(...xs) - Math.min(...xs)
    const h = (Math.max(...zs) - Math.min(...zs)) * Math.sin(desired.pitch)
    const mobile = width < 760
    const availableWidth = Math.max(180, free.width - (picking ? 90 : mobile ? 96 : 190))
    const availableHeight = Math.max(120, free.height - (picking ? 70 : 130))
    const zoom =
      (Math.min(availableWidth / Math.max(w, 1), availableHeight / Math.max(h, 1)) * desired.span) / height
    const fitted = clamp(zoom, 0.34, 1.68)
    fly(x * c + z * s, z * c - x * s, fitted)
  }
  function fit(trip) {
    const options = simRef.current.options
    if (!trip) return fly(...point(simRef.current.origin), 1)
    framePoints(options.flatMap((o) => [...o.nodes.map((id) => vec(point(id))), vec(bay(o.station))]))
  }
  function pickStart() {
    framePoints(
      Object.keys(origins).map((id) => vec(point(id))),
      true,
    )
  }
  const fingers = new Map()
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId, [e.clientX, e.clientY])
  }
  canvas.onlostpointercapture = (e) => fingers.delete(e.pointerId)
  canvas.onpointermove = (e) => {
    const pos = fingers.get(e.pointerId)
    if (!pos) return
    const dx = e.clientX - pos[0],
      dy = e.clientY - pos[1]
    if (fingers.size > 1) {
      const other = [...fingers.values()].find((p) => p !== pos)
      const dist = Math.hypot(pos[0] - other[0], pos[1] - other[1])
      if (dist > 3) zoom(Math.hypot(e.clientX - other[0], e.clientY - other[1]) / dist)
      desired.yaw -= dx * 0.003
    } else if (e.buttons === 2 || e.shiftKey) {
      desired.yaw -= dx * 0.006
      desired.pitch = clamp(desired.pitch + dy * 0.005, 0.38, 1.46)
    } else {
      follow = false
      const step = view.span / (height * view.zoom)
      const x = dx * step,
        z = (dy * step) / Math.sin(view.pitch)
      const c = Math.cos(view.yaw),
        s = Math.sin(view.yaw)
      desired.x = clamp(desired.x - x * c - z * s, -112, 112)
      desired.z = clamp(desired.z + x * s - z * c, -112, 112)
    }
    fingers.set(e.pointerId, [e.clientX, e.clientY])
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(-e.deltaY * 0.0013))
  }
  const tmp = new T.Vector3()
  function pin(el, pos) {
    tmp.copy(pos).project(camera)
    el.style.visibility = Math.abs(tmp.x) > 1 || Math.abs(tmp.y) > 1.2 ? 'hidden' : ''
    el.style.transform =
      'translate3d(' +
      (((1 + tmp.x) * width) / 2).toFixed(1) +
      'px,' +
      (((1 - tmp.y) * height) / 2).toFixed(1) +
      'px,0)'
  }
  // Algorithm state drawn over the map: junctions carry data-at, roads data-edge.
  function overlay() {
    for (const el of container.querySelectorAll('[data-at]')) {
      if (el.stamp === stamp) continue
      const ids = el.dataset.at.split('|').map((id) => vec(point(id), 1))
      pin(el, ids.length > 1 ? ids[0].lerp(ids[1], 0.5) : ids[0])
      el.stamp = stamp
    }
    for (const line of container.querySelectorAll('[data-edge]')) {
      if (line.stamp === stamp) continue
      line.dataset.edge.split('|').forEach((id, i) => {
        tmp.copy(vec(point(id), 1)).project(camera)
        line.setAttribute('x' + (i + 1), (((1 + tmp.x) * width) / 2).toFixed(1))
        line.setAttribute('y' + (i + 1), (((1 - tmp.y) * height) / 2).toFixed(1))
      })
      line.stamp = stamp
    }
  }
  let overhead = false
  let last = performance.now(),
    elapsed = 0,
    frame,
    oldClosed,
    prevUI = 0
  function draw(now) {
    const dt = clamp((now - last) / 1000, 0, 0.3)
    last = now
    const sim = simRef.current
    if (light !== sim.light) {
      light = sim.light
      const [x, y, z, tint, strength, ambient] = lighting[light]
      sun.position.set(x, y, z)
      sun.color.set(tint)
      sun.intensity = strength
      sky.intensity = ambient
      const evening = light === 'Evening'
      const sunset = light === 'Sunset'
      sky.color.set(evening ? 0x7b9ce8 : sunset ? 0xa5bbec : 0xd9e7ff)
      sky.groundColor.set(evening ? 0x48588c : sunset ? 0xe5bac0 : 0xf9e4d1)
      scene.background.set(evening ? 0x47496b : sunset ? 0xffc499 : 0xe1e8ec)
      scene.fog.color.set(evening ? 0x685f8c : sunset ? 0xffc6aa : 0xf1f6fc)
      scene.fog.far = evening ? 645 : sunset ? 674 : 710
      route.car.material.emissive.set(evening ? 0x001d60 : 0x000000)
      setStreetLighting(evening ? 1 : sunset ? 0.43 : 0)
      renderer.shadowMap.needsUpdate = true
      cache.invalidate()
      // Render the full city when regenerating the directional shadow map.
      camera.layers.enableAll()
    }
    if (sim.running || sim.phase === 'ready' || sim.phase === 'done') elapsed += dt
    const previous = sim.phase
    const moving = sim.running
    sim.step(dt)
    if (follow && previous !== sim.phase && sim.phase === 'charging') desired.zoom = width < 760 ? 3.8 : 2.95
    if (previous !== sim.phase || moving !== sim.running || (moving && now - prevUI > 100)) {
      prevUI = now
      tick()
    }
    if (oldClosed !== sim.closed) {
      barriers(sim.closed)
      oldClosed = sim.closed
    }
    animateTraffic(elapsed, sim)
    route.update(sim, elapsed, dt)
    if (follow) {
      const look = sim.phase === 'driving' ? 13 * (1 - sim.progress ** 10) : 0
      desired.x = route.car.position.x + look * Math.sin(route.car.rotation.y)
      desired.z = route.car.position.z + look * Math.cos(route.car.rotation.y)
    }
    if (overhead !== desired.pitch > 1) {
      overhead = desired.pitch > 1
      setFlat(overhead)
    }
    const ease = 1 - Math.exp(-dt * (fingers.size ? 16 : follow ? 3.7 : 5))
    let settled = true
    for (const key in view) {
      const delta = desired[key] - view[key]
      if (Math.abs(delta) < 0.0001) view[key] = desired[key]
      else {
        view[key] += delta * ease
        settled = false
      }
    }
    const { x, z, yaw, pitch } = view
    const unit = view.span / (height * view.zoom)
    camera.left = (-width / 2 - view.ox) * unit
    camera.right = (width / 2 - view.ox) * unit
    camera.top = (height / 2 + view.oy) * unit
    camera.bottom = (-height / 2 + view.oy) * unit
    camera.position.set(
      x + 450 * Math.sin(yaw) * Math.cos(pitch),
      450 * Math.sin(pitch),
      z + 450 * Math.cos(yaw) * Math.cos(pitch),
    )
    camera.lookAt(x, 0, z)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    if (!settled) stamp++
    overlay()
    for (const m of markers) pin(m.el, m.pos)
    pin(carPin, route.car.position)
    for (const junction of container.querySelectorAll('[data-origin]')) {
      pin(junction, vec(point(junction.dataset.origin)))
    }
    for (const marker of container.querySelectorAll('[data-segment]')) {
      const [a, b] = marker.dataset.segment.split('|')
      pin(marker, vec(point(a), 1).lerp(vec(point(b), 1), 0.5))
    }
    const grid = container.querySelector('.power')
    if (grid) {
      for (const line of grid.children) {
        const [a, b] = line.dataset.link.split('|')
        const location = (id) =>
          id === 'Grid' ? vec([-64, -36], 3) : vec(bay(stations.find((s) => s.id === id)), 2)
        const start = location(a).project(camera),
          end = location(b).project(camera)
        const dx = ((end.x - start.x) * width) / 2,
          dy = (-(end.y - start.y) * height) / 2
        line.style.width = Math.hypot(dx, dy) + 'px'
        line.style.transform =
          'translate(' +
          ((1 + start.x) * width) / 2 +
          'px,' +
          ((1 - start.y) * height) / 2 +
          'px) rotate(' +
          Math.atan2(dy, dx) +
          'rad)'
      }
      pin(container.querySelector('#gridpin'), vec([-64, -36], 3))
    }
    compass.style.transform = 'rotate(' + yaw + 'rad)'
    cache.render(settled)
    frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)
  return {
    reset,
    fit,
    pickStart,
    showRoutes: route.show,
    inset(fn) {
      insets = fn
      resize()
    },
    zoom,
    fly,
    track(enabled = true) {
      follow = enabled
      if (enabled) {
        desired.zoom = width < 760 ? 2.65 : 1.98
        desired.pitch = 0.81
      }
    },
    tilt() {
      desired.pitch = desired.pitch > 1 ? initial.pitch : 1.55
    },
    north() {
      desired.yaw = 0
    },
    destroy() {
      observer.disconnect()
      cancelAnimationFrame(frame)
      scene.traverse((obj) => {
        obj.geometry?.dispose()
        obj.material?.map?.dispose()
        obj.material?.emissiveMap?.dispose()
        obj.material?.dispose()
      })
      cache.dispose()
      sun.shadow.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
