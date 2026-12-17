import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MapPin, RotateCcw, SunMedium, ZoomIn, ZoomOut } from 'lucide-react'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import './vault3d.css'

const SPECIMENS = [
  {
    id: 'bar',
    label: '24K Bar',
    tag: '999.9 FINE GOLD',
    sub: 'Minted 100 g bar · Satin & mirror bevel',
    pins: [
      { id: 'assay', pos: [0, 0.14, 0.3], title: '999.9 Assay Stamp', desc: 'Laser-verified 24K fine bullion hallmark.' },
      { id: 'bevel', pos: [0.76, -0.68, 0.2], title: 'Mirror-Polished Bevel', desc: 'High-lustre chamfered edge framing a satin-brushed face.' },
    ],
  },
  {
    id: 'coin',
    label: '22K Coin',
    tag: '916 HALLMARKED',
    sub: 'Sovereign bullion · Milled security edge',
    pins: [
      { id: 'relief', pos: [0, 0.05, 0.14], title: '916 Sovereign Relief', desc: 'Sunburst minting struck in 22K gold.' },
      { id: 'bezel', pos: [1.18, 0.32, 0.1], title: 'Raised Security Rim', desc: 'Protective milled bezel prevents face wear.' },
    ],
  },
  {
    id: 'ring',
    label: 'Ring',
    tag: 'PAVÉ SOLITAIRE',
    sub: 'Pavé shoulders · 4-prong cathedral setting',
    hasGem: true,
    pins: [
      { id: 'crown', pos: [0.3, 0.94, 0.3], title: '4-Prong Cathedral', desc: 'Hand-sculpted claws maximize light entry.' },
      { id: 'stone', pos: [0, 1.24, 0.04], title: 'Brilliant Center Stone', desc: 'Switch Diamond, Ruby, Emerald or Sapphire below.' },
      { id: 'pave', pos: [0.85, 0.12, 0.12], title: 'Micro-Pavé Shoulders', desc: '10 flush-set accent stones along the upper band.' },
    ],
  },
  {
    id: 'bangle',
    label: 'Bangle',
    tag: '916 KADA BANGLE',
    sub: 'Diamond-cut facets · Gem-studded stations',
    pins: [
      { id: 'facets', pos: [1.24, 0.0, 0.18], title: 'Diamond-Cut Facets', desc: 'Precision chevron cuts catch warm showroom light.' },
      { id: 'studs', pos: [0.0, 0.0, 1.26], title: 'Bezel-Set Accent Stones', desc: 'Flush-mounted stones spaced symmetrically around the band.' },
    ],
  },
  {
    id: 'diamond',
    label: 'Gem',
    tag: 'VVS1 · IOR 2.417',
    sub: 'Multi-tier brilliant cut · High dispersion',
    hasGem: true,
    pins: [
      { id: 'table', pos: [0, 0.64, 0], title: 'Crisp Crown Facets', desc: 'Multi-angled crown tier splits light into vivid fire.' },
      { id: 'pavilion', pos: [0.5, -0.36, 0.5], title: 'Deep Pavilion Cut', desc: 'Stepped pavilion facets bounce light back through the table.' },
    ],
  },
]

const METALS = [
  { id: 'yellow', label: 'Yellow Gold', short: 'Yellow', hex: 0xf4c356, swatch: '#ecc05a' },
  { id: 'rose', label: 'Rose Gold', short: 'Rose', hex: 0xe89b82, swatch: '#e59c85' },
  { id: 'white', label: 'White Gold', short: 'White', hex: 0xe8ecf2, swatch: '#e4e8ee' },
]

const GEMS = [
  { id: 'diamond', label: 'Diamond', short: 'Diamond', color: 0xffffff, atten: 0xf6f9ff, dist: 5.0, trans: 0.94, ior: 2.417, irid: 0.9, spec: 0xffffff, swatch: 'linear-gradient(135deg, #ffffff, #cbd5e1)', tag: 'VVS1 · IOR 2.417' },
  { id: 'ruby', label: 'Ruby', short: 'Ruby', color: 0xff2a62, atten: 0x99062b, dist: 0.75, trans: 0.82, ior: 1.77, irid: 0.32, spec: 0xffb3c7, swatch: 'linear-gradient(135deg, #ff4d79, #9f0b32)', tag: 'RUBY · IOR 1.77' },
  { id: 'emerald', label: 'Emerald', short: 'Emerald', color: 0x18cf6e, atten: 0x055c2b, dist: 0.72, trans: 0.8, ior: 1.58, irid: 0.28, spec: 0xb0ffd4, swatch: 'linear-gradient(135deg, #34d399, #065f46)', tag: 'EMERALD · IOR 1.58' },
  { id: 'sapphire', label: 'Sapphire', short: 'Sapphire', color: 0x2f76ff, atten: 0x0f2d94, dist: 0.75, trans: 0.84, ior: 1.77, irid: 0.35, spec: 0xb8d4ff, swatch: 'linear-gradient(135deg, #60a5fa, #1e3a8a)', tag: 'SAPPHIRE · IOR 1.77' },
]

const LIGHTS = [
  { id: 'showroom', label: 'Showroom', keyCol: 0xffe6b3, keyInt: 2.8, rimCol: 0xe3b85d, rimInt: 1.8, fillInt: 0.45, exp: 1.26 },
  { id: 'daylight', label: 'Daylight', keyCol: 0xffffff, keyInt: 2.6, rimCol: 0xcbe0ff, rimInt: 1.65, fillInt: 0.65, exp: 1.34 },
  { id: 'midnight', label: 'Midnight', keyCol: 0xffefc7, keyInt: 3.1, rimCol: 0xc77d28, rimInt: 2.1, fillInt: 0.18, exp: 1.14 },
]

function makeMetalMaterial(hex, extra = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color: hex,
    metalness: 1.0,
    roughness: 0.13,
    envMapIntensity: 1.68,
    ...extra,
  })
  mat.userData.isGold = true
  return mat
}

function makeGemMaterial(gem) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: gem.color,
    attenuationColor: new THREE.Color(gem.atten),
    attenuationDistance: gem.dist,
    metalness: 0.1,
    roughness: 0.015,
    transmission: gem.trans,
    thickness: 1.85,
    ior: gem.ior,
    reflectivity: 1.0,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(gem.spec),
    clearcoat: 1.0,
    clearcoatRoughness: 0.01,
    iridescence: gem.irid,
    iridescenceIOR: 1.75,
    envMapIntensity: 3.1,
    flatShading: true,
  })
  mat.userData.isGem = true
  return mat
}

function applyGemToMaterial(mat, gem) {
  mat.color.setHex(gem.color)
  mat.attenuationColor.setHex(gem.atten)
  mat.attenuationDistance = gem.dist
  mat.transmission = gem.trans
  mat.ior = gem.ior
  mat.iridescence = gem.irid
  mat.specularColor.setHex(gem.spec)
  mat.needsUpdate = true
}

/** Multi-tiered brilliant-cut gemstone geometry for crisp star/crown/pavilion light play. */
function makeGemGeometry(scale = 1) {
  const pts = [
    new THREE.Vector2(0.0, -1.24 * scale),
    new THREE.Vector2(0.56 * scale, -0.52 * scale),
    new THREE.Vector2(1.18 * scale, 0.14 * scale),
    new THREE.Vector2(1.22 * scale, 0.24 * scale),
    new THREE.Vector2(0.98 * scale, 0.48 * scale),
    new THREE.Vector2(0.70 * scale, 0.66 * scale),
    new THREE.Vector2(0.0, 0.66 * scale),
  ]
  const geo = new THREE.LatheGeometry(pts, 24)
  geo.computeVertexNormals()
  return geo
}

function makeBarMap() {
  const w = 1024
  const h = 512
  const bump = document.createElement('canvas')
  bump.width = w
  bump.height = h
  const ctx = bump.getContext('2d')

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, w, h)

  for (let y = 0; y < h; y += 2) {
    const shade = 122 + Math.floor(Math.random() * 14)
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`
    ctx.fillRect(0, y, w, 1)
  }

  ctx.strokeStyle = '#303030'
  ctx.lineWidth = 9
  ctx.strokeRect(56, 48, w - 112, h - 96)
  ctx.strokeStyle = '#d8d8d8'
  ctx.lineWidth = 3
  ctx.strokeRect(64, 56, w - 128, h - 112)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#242424'
  ctx.font = '700 44px Georgia, serif'
  ctx.fillText('SETHUPATHY', w / 2, 148)

  ctx.font = '600 22px monospace'
  ctx.fillText('GOLDCORP · COIMBATORE', w / 2, 188)

  ctx.font = '700 96px sans-serif'
  ctx.fillText('999.9', w / 2, 304)

  ctx.font = '600 26px monospace'
  ctx.fillText('FINE GOLD · 100g', w / 2, 368)

  ctx.beginPath()
  ctx.moveTo(w / 2, 404)
  ctx.lineTo(w / 2 + 18, 424)
  ctx.lineTo(w / 2, 444)
  ctx.lineTo(w / 2 - 18, 424)
  ctx.closePath()
  ctx.fill()

  const bumpTex = new THREE.CanvasTexture(bump)
  bumpTex.colorSpace = THREE.NoColorSpace
  bumpTex.anisotropy = 4
  return bumpTex
}

function makeCoinMap() {
  const s = 1024
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, s, s)

  const cx = s / 2
  const cy = s / 2

  ctx.strokeStyle = '#dedede'
  ctx.lineWidth = 14
  ctx.beginPath()
  ctx.arc(cx, cy, 452, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#323232'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.arc(cx, cy, 412, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#a0a0a0'
  ctx.lineWidth = 3
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * 180, cy + Math.sin(a) * 180)
    ctx.lineTo(cx + Math.cos(a) * 380, cy + Math.sin(a) * 380)
    ctx.stroke()
  }

  ctx.fillStyle = '#242424'
  ctx.textAlign = 'center'
  ctx.font = '700 104px sans-serif'
  ctx.fillText('916', cx, cy + 16)
  ctx.font = '700 38px Georgia, serif'
  ctx.fillText('SETHUPATHY', cx, cy - 110)
  ctx.font = '600 32px monospace'
  ctx.fillText('22K · 8 GRAMS', cx, cy + 110)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.NoColorSpace
  tex.anisotropy = 4
  return tex
}

function makeBangleMap() {
  const w = 1024
  const h = 256
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = '#323232'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.moveTo(0, 42)
  ctx.lineTo(w, 42)
  ctx.moveTo(0, h - 42)
  ctx.lineTo(w, h - 42)
  ctx.stroke()

  const step = 64
  for (let x = -step; x < w + step; x += step) {
    ctx.fillStyle = '#c4c4c4'
    ctx.beginPath()
    ctx.moveTo(x, h / 2)
    ctx.lineTo(x + step / 2, 60)
    ctx.lineTo(x + step, h / 2)
    ctx.lineTo(x + step / 2, h - 60)
    ctx.closePath()
    ctx.fill()

    ctx.strokeStyle = '#3a3a3a'
    ctx.lineWidth = 4
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.repeat.set(6, 1)
  tex.colorSpace = THREE.NoColorSpace
  tex.anisotropy = 4
  return tex
}

function makeGlowSpriteTexture() {
  const s = 64
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255, 248, 224, 1)')
  g.addColorStop(0.28, 'rgba(246, 220, 155, 0.75)')
  g.addColorStop(1, 'rgba(246, 220, 155, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function buildBarGroup(hex) {
  const group = new THREE.Group()
  const w = 1.48
  const h = 2.55
  const r = 0.2
  const shape = new THREE.Shape()
  shape.moveTo(-w / 2 + r, -h / 2)
  shape.lineTo(w / 2 - r, -h / 2)
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
  shape.lineTo(w / 2, h / 2 - r)
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
  shape.lineTo(-w / 2 + r, h / 2)
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
  shape.lineTo(-w / 2, -h / 2 + r)
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.13,
    bevelSize: 0.13,
    bevelSegments: 8,
    curveSegments: 16,
  })
  geo.center()

  group.add(new THREE.Mesh(geo, makeMetalMaterial(hex, { roughness: 0.1 })))

  const bumpTex = makeBarMap()
  const plateGeo = new THREE.PlaneGeometry(1.32, 2.38)
  const plateMat = makeMetalMaterial(hex, { roughness: 0.19, bumpMap: bumpTex, bumpScale: 0.036 })

  const frontPlate = new THREE.Mesh(plateGeo, plateMat)
  frontPlate.position.z = 0.251
  const backPlate = new THREE.Mesh(plateGeo, plateMat)
  backPlate.position.z = -0.251
  backPlate.rotation.y = Math.PI
  group.add(frontPlate, backPlate)

  group.rotation.set(-0.2, 0.36, 0.08)
  return group
}

function buildCoinGroup(hex) {
  const group = new THREE.Group()
  const coinTex = makeCoinMap()
  const rimMat = makeMetalMaterial(hex, { roughness: 0.11 })
  const faceMat = makeMetalMaterial(hex, { roughness: 0.18, bumpMap: coinTex, bumpScale: 0.04 })

  const bodyGeo = new THREE.CylinderGeometry(1.26, 1.26, 0.16, 72)
  bodyGeo.rotateX(Math.PI / 2)
  group.add(new THREE.Mesh(bodyGeo, [rimMat, faceMat, faceMat]))

  const torusGeo = new THREE.TorusGeometry(1.23, 0.052, 18, 72)
  const frontBezel = new THREE.Mesh(torusGeo, rimMat)
  frontBezel.position.z = 0.08
  const backBezel = new THREE.Mesh(torusGeo, rimMat)
  backBezel.position.z = -0.08
  group.add(frontBezel, backBezel)

  group.rotation.set(-0.18, 0.42, 0.06)
  return group
}

function buildRingGroup(hex, gem) {
  const group = new THREE.Group()
  const goldMat = makeMetalMaterial(hex, { roughness: 0.1 })

  // Comfort-fit sculpted shank
  const bandGeo = new THREE.TorusGeometry(0.86, 0.13, 32, 96)
  const band = new THREE.Mesh(bandGeo, goldMat)
  band.position.y = -0.18
  group.add(band)

  // Pavé accent diamonds along both upper shoulders of the band
  const paveGeo = new THREE.OctahedronGeometry(0.058, 0)
  const paveMat = makeGemMaterial(GEMS[0])
  const shoulderAngles = [0.42, 0.56, 0.70, 0.84, 0.98, Math.PI - 0.42, Math.PI - 0.56, Math.PI - 0.70, Math.PI - 0.84, Math.PI - 0.98]
  shoulderAngles.forEach((a) => {
    const stone = new THREE.Mesh(paveGeo, paveMat)
    const r = 0.98
    stone.position.set(Math.cos(a) * r, -0.18 + Math.sin(a) * r, 0)
    stone.rotation.set(a, a * 0.5, 0)
    group.add(stone)
  })

  // Cathedral shoulder collar + gallery ring
  const collarGeo = new THREE.CylinderGeometry(0.28, 0.19, 0.2, 32)
  const collar = new THREE.Mesh(collarGeo, goldMat)
  collar.position.y = 0.74
  group.add(collar)

  const galleryGeo = new THREE.TorusGeometry(0.32, 0.032, 16, 48)
  galleryGeo.rotateX(Math.PI / 2)
  const gallery = new THREE.Mesh(galleryGeo, goldMat)
  gallery.position.y = 0.91
  group.add(gallery)

  // 4 sculpted claws
  const prongGeo = new THREE.CylinderGeometry(0.03, 0.044, 0.38, 16)
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4
    const prong = new THREE.Mesh(prongGeo, goldMat)
    const r = 0.31
    prong.position.set(Math.cos(angle) * r, 0.94, Math.sin(angle) * r)
    prong.rotation.z = Math.cos(angle) * 0.22
    prong.rotation.x = -Math.sin(angle) * 0.22
    group.add(prong)
  }

  // Center solitaire stone
  const stone = new THREE.Mesh(makeGemGeometry(0.38), makeGemMaterial(gem))
  stone.position.y = 1.03
  group.add(stone)

  group.rotation.set(0.28, 0.55, -0.08)
  return group
}

function buildBangleGroup(hex) {
  const group = new THREE.Group()
  const bangleBump = makeBangleMap()

  const pts = [
    new THREE.Vector2(1.08, -0.24),
    new THREE.Vector2(1.06, 0.0),
    new THREE.Vector2(1.08, 0.24),
    new THREE.Vector2(1.16, 0.28),
    new THREE.Vector2(1.22, 0.21),
    new THREE.Vector2(1.24, 0.0),
    new THREE.Vector2(1.22, -0.21),
    new THREE.Vector2(1.16, -0.28),
    new THREE.Vector2(1.08, -0.24),
  ]
  const bodyGeo = new THREE.LatheGeometry(pts, 96)
  bodyGeo.computeVertexNormals()
  const bodyMat = makeMetalMaterial(hex, {
    roughness: 0.14,
    bumpMap: bangleBump,
    bumpScale: 0.028,
  })
  group.add(new THREE.Mesh(bodyGeo, bodyMat))

  const rimMat = makeMetalMaterial(hex, { roughness: 0.1 })
  const rimGeo = new THREE.TorusGeometry(1.18, 0.034, 16, 96)
  rimGeo.rotateX(Math.PI / 2)
  const topRim = new THREE.Mesh(rimGeo, rimMat)
  topRim.position.y = 0.26
  const botRim = new THREE.Mesh(rimGeo, rimMat)
  botRim.position.y = -0.26
  group.add(topRim, botRim)

  // 8 flush bezel-set diamond stations around the bangle
  const bezelGeo = new THREE.CylinderGeometry(0.09, 0.1, 0.06, 20)
  bezelGeo.rotateX(Math.PI / 2)
  const studGeo = new THREE.OctahedronGeometry(0.065, 0)
  const studMat = makeGemMaterial(GEMS[0])
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const x = Math.cos(a) * 1.24
    const z = Math.sin(a) * 1.24
    const bezel = new THREE.Mesh(bezelGeo, rimMat)
    bezel.position.set(x, 0, z)
    bezel.lookAt(x * 2, 0, z * 2)
    const stud = new THREE.Mesh(studGeo, studMat)
    stud.position.set(Math.cos(a) * 1.26, 0, Math.sin(a) * 1.26)
    group.add(bezel, stud)
  }

  group.rotation.set(0.56, 0.38, -0.18)
  return group
}

function buildDiamondGroup(hex, gem) {
  const group = new THREE.Group()
  const stone = new THREE.Mesh(makeGemGeometry(0.84), makeGemMaterial(gem))
  stone.position.y = 0.14
  group.add(stone)

  const ringGeo = new THREE.TorusGeometry(0.57, 0.038, 16, 48)
  ringGeo.rotateX(Math.PI / 2)
  const ringMat = makeMetalMaterial(hex, { roughness: 0.11 })
  const gallery = new THREE.Mesh(ringGeo, ringMat)
  gallery.position.y = -0.28
  group.add(gallery)

  group.rotation.set(0.24, 0.4, 0.05)
  return group
}

function buildStagePedestal() {
  const ped = new THREE.Group()
  const ringGeo = new THREE.RingGeometry(1.15, 1.18, 72)
  ringGeo.rotateX(-Math.PI / 2)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xd9b25f,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
  })
  const innerRing = new THREE.Mesh(ringGeo, ringMat)
  innerRing.position.y = -1.48

  const outerGeo = new THREE.RingGeometry(1.42, 1.435, 72)
  outerGeo.rotateX(-Math.PI / 2)
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xf6dc9b,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  })
  const outerRing = new THREE.Mesh(outerGeo, outerMat)
  outerRing.position.y = -1.49

  // Soft studio contact shadow underneath the hovering specimen
  const s = 128
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(0, 0, 0, 0.46)')
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.16)')
  g.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  const shadowTex = new THREE.CanvasTexture(c)
  const shadowGeo = new THREE.PlaneGeometry(2.8, 2.8)
  shadowGeo.rotateX(-Math.PI / 2)
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  const shadow = new THREE.Mesh(shadowGeo, shadowMat)
  shadow.position.y = -1.5

  ped.add(innerRing, outerRing, shadow)
  return ped
}

function buildSparkleField() {
  const count = 26
  const pos = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.4
    const rad = 1.45 + Math.random() * 1.1
    pos[i * 3] = Math.cos(a) * rad
    pos[i * 3 + 1] = (Math.random() - 0.5) * 2.2
    pos[i * 3 + 2] = Math.sin(a) * rad
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const mat = new THREE.PointsMaterial({
    size: 0.13,
    map: makeGlowSpriteTexture(),
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  return new THREE.Points(geo, mat)
}

function disposeObject(root) {
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose()
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m) => {
        m.map?.dispose()
        m.bumpMap?.dispose()
        m.roughnessMap?.dispose()
        m.dispose()
      })
    }
  })
}

const DEFAULT_CAM_Z = 5.95

/**
 * Interactive 3D configurator: Bullion, Coin, Pavé Solitaire Ring, Studded Gold Bangle & Multi-tier Gemstone.
 * Optional `glbUrl` prop loads a custom showroom `.glb` / Draco-compressed `.glb` scan from `public/models/`.
 */
export default function Vault3D({ initial = 'bar', compact = false, glbUrl = '' }) {
  const { isTa } = useLang()
  const vt = ta.tools.vault
  const mountRef = useRef(null)
  const controlsRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const sceneRef = useRef(null)
  const lightsRef = useRef(null)
  const modelRef = useRef(null)
  const pinElsRef = useRef({})

  const [active, setActive] = useState(initial)
  const [metal, setMetal] = useState('yellow')
  const [gemId, setGemId] = useState('diamond')
  const [lightId, setLightId] = useState('showroom')
  const [showPins, setShowPins] = useState(true)
  const [openPin, setOpenPin] = useState(null)
  const [supported, setSupported] = useState(true)

  const current = SPECIMENS.find((s) => s.id === active) || SPECIMENS[0]
  const currentMetal = METALS.find((m) => m.id === metal) || METALS[0]
  const currentGem = GEMS.find((g) => g.id === gemId) || GEMS[0]
  const currentLight = LIGHTS.find((l) => l.id === lightId) || LIGHTS[0]

  const metalRef = useRef(currentMetal.hex)
  const gemRef = useRef(currentGem)
  const activePinsRef = useRef(current.pins)
  const showPinsRef = useRef(showPins)

  metalRef.current = currentMetal.hex
  gemRef.current = currentGem
  activePinsRef.current = current.pins
  showPinsRef.current = showPins

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setSupported(false)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.26
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const scene = new THREE.Scene()
    sceneRef.current = scene

    const pmrem = new THREE.PMREMGenerator(renderer)
    const env = new RoomEnvironment()
    const envRT = pmrem.fromScene(env, 0.04)
    scene.environment = envRT.texture

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30)
    camera.position.set(0, 0.35, DEFAULT_CAM_Z)
    cameraRef.current = camera

    const key = new THREE.DirectionalLight(0xffe6b3, 2.8)
    key.position.set(4, 5.5, 5)
    const rim = new THREE.DirectionalLight(0xe3b85d, 1.8)
    rim.position.set(-4.5, -2, -3.5)
    const kicker = new THREE.PointLight(0xfff4d6, 2.4, 12)
    kicker.position.set(-2.5, 3, 4)
    const fill = new THREE.AmbientLight(0xffffff, 0.45)
    scene.add(key, rim, kicker, fill)
    lightsRef.current = { key, rim, fill }

    const pedestal = buildStagePedestal()
    const sparkles = buildSparkleField()
    scene.add(pedestal, sparkles)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enableZoom = false
    controls.enablePan = false
    controls.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    controls.autoRotateSpeed = 1.15
    controlsRef.current = controls

    const resize = () => {
      const w = el.clientWidth || 400
      const h = el.clientHeight || 300
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    }, { threshold: 0.01 })
    io.observe(el)

    const projVec = new THREE.Vector3()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let scrollTilt = 0
    let raf = 0
    const clock = new THREE.Clock()

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) return
      const t = clock.getElapsedTime()
      if (modelRef.current && controls.autoRotate) {
        modelRef.current.position.y = Math.sin(t * 1.35) * 0.055
      }
      if (modelRef.current && !reducedMotion) {
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight || 1
        const clamped = Math.max(0, Math.min(1, (rect.top + rect.height * 0.5) / vh))
        const targetTilt = (0.5 - clamped) * 0.75
        scrollTilt += (targetTilt - scrollTilt) * 0.08
        modelRef.current.rotation.y = (modelRef.current.userData.baseRotY || 0) + scrollTilt
      }
      sparkles.rotation.y = t * 0.08
      controls.update()
      renderer.render(scene, camera)

      const model = modelRef.current
      if (model && showPinsRef.current) {
        model.updateMatrixWorld()
        const w = el.clientWidth
        const h = el.clientHeight
        const pins = activePinsRef.current || []
        for (let i = 0; i < pins.length; i++) {
          const pin = pins[i]
          const node = pinElsRef.current[pin.id]
          if (!node) continue
          projVec.set(pin.pos[0], pin.pos[1], pin.pos[2]).applyMatrix4(model.matrixWorld).project(camera)
          const sx = Math.max(24, Math.min(w - 24, (projVec.x * 0.5 + 0.5) * w))
          const sy = Math.max(24, Math.min(h - 24, (-projVec.y * 0.5 + 0.5) * h))
          const inFront = projVec.z < 1
          node.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`
          node.style.opacity = inFront ? '1' : '0'
          node.dataset.flipX = sx > w * 0.54 ? '1' : '0'
          node.dataset.flipY = sy > h * 0.58 ? '1' : '0'
        }
      }
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      controls.dispose()
      if (modelRef.current) {
        scene.remove(modelRef.current)
        disposeObject(modelRef.current)
      }
      scene.remove(pedestal, sparkles)
      disposeObject(pedestal)
      disposeObject(sparkles)
      env.dispose()
      envRT.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
      sceneRef.current = null
      cameraRef.current = null
      rendererRef.current = null
      lightsRef.current = null
      controlsRef.current = null
      modelRef.current = null
    }
  }, [])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    let cancelled = false

    const swapModel = (next) => {
      if (cancelled || !sceneRef.current) {
        disposeObject(next)
        return
      }
      if (modelRef.current) {
        scene.remove(modelRef.current)
        disposeObject(modelRef.current)
      }
      next.userData.baseRotY = next.rotation.y
      modelRef.current = next
      scene.add(next)
      setOpenPin(null)
    }

    const buildFallback = () => {
      const hex = metalRef.current
      const gem = gemRef.current
      const builders = {
        bar: () => buildBarGroup(hex),
        coin: () => buildCoinGroup(hex),
        ring: () => buildRingGroup(hex, gem),
        bangle: () => buildBangleGroup(hex),
        diamond: () => buildDiamondGroup(hex, gem),
      }
      return (builders[active] || builders.bar)()
    }

    if (glbUrl) {
      Promise.all([
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/loaders/DRACOLoader.js'),
      ])
        .then(([{ GLTFLoader }, { DRACOLoader }]) => {
          if (cancelled) return
          const loader = new GLTFLoader()
          const draco = new DRACOLoader()
          draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')
          loader.setDRACOLoader(draco)
          loader.load(
            glbUrl,
            (gltf) => {
              const root = gltf.scene
              const box = new THREE.Box3().setFromObject(root)
              const size = box.getSize(new THREE.Vector3())
              const center = box.getCenter(new THREE.Vector3())
              const maxDim = Math.max(size.x, size.y, size.z) || 1
              const scale = 2.4 / maxDim
              root.scale.setScalar(scale)
              root.position.copy(center).multiplyScalar(-scale)
              root.traverse((obj) => {
                if (obj.isMesh && obj.material) {
                  const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
                  mats.forEach((m) => {
                    m.envMapIntensity = 1.65
                    if (m.metalness >= 0.6) m.userData.isGold = true
                  })
                }
              })
              draco.dispose()
              swapModel(root)
            },
            undefined,
            () => {
              draco.dispose()
              swapModel(buildFallback())
            },
          )
        })
        .catch(() => swapModel(buildFallback()))
      return () => { cancelled = true }
    }

    swapModel(buildFallback())
    return () => { cancelled = true }
  }, [active, glbUrl])

  useEffect(() => {
    const model = modelRef.current
    if (!model) return
    model.traverse((obj) => {
      if (!obj.material) return
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m) => {
        if (m.userData?.isGold) m.color.setHex(currentMetal.hex)
      })
    })
  }, [currentMetal])

  useEffect(() => {
    const model = modelRef.current
    if (!model) return
    model.traverse((obj) => {
      if (!obj.material) return
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m, idx) => {
        // Keep pavé / bangle stud accent stones crisp white diamond while updating center stone
        if (m.userData?.isGem && idx === 0 && obj.geometry?.type === 'LatheGeometry') {
          applyGemToMaterial(m, currentGem)
        }
      })
    })
  }, [currentGem])

  useEffect(() => {
    const l = lightsRef.current
    const r = rendererRef.current
    if (!l || !r) return
    l.key.color.setHex(currentLight.keyCol)
    l.key.intensity = currentLight.keyInt
    l.rim.color.setHex(currentLight.rimCol)
    l.rim.intensity = currentLight.rimInt
    l.fill.intensity = currentLight.fillInt
    r.toneMappingExposure = currentLight.exp
  }, [currentLight])

  const nudgeZoom = (delta) => {
    const cam = cameraRef.current
    if (!cam) return
    const dist = cam.position.length()
    const nextDist = Math.max(4.0, Math.min(8.2, dist + delta))
    cam.position.setLength(nextDist)
  }

  const resetView = () => {
    controlsRef.current?.reset()
    cameraRef.current?.position.set(0, 0.35, DEFAULT_CAM_Z)
    setOpenPin(null)
  }

  const cycleLighting = () => {
    const idx = LIGHTS.findIndex((l) => l.id === lightId)
    setLightId(LIGHTS[(idx + 1) % LIGHTS.length].id)
  }

  if (!supported) {
    return (
      <figure className="purity__photo">
        <img src="/img/gold-bars.webp" alt="A gold bar stamped 999.9 fine gold" loading="lazy" />
        <figcaption className="purity__badge">
          <strong>999.9</strong>
          <span>24K fine gold, the purest standard</span>
        </figcaption>
      </figure>
    )
  }

  const hudTag = active === 'diamond' ? currentGem.tag : active === 'ring' ? `${currentMetal.short.toUpperCase()} · ${currentGem.short.toUpperCase()}` : current.tag

  return (
    <div className={`vault3d vault3d--${lightId} ${compact ? 'vault3d--compact' : ''}`}>
      <div className="vault3d__glow" aria-hidden="true" />
      <span className="vault3d__frame" aria-hidden="true" />

      <div className="vault3d__top">
        <div className="vault3d__tabs" role="tablist" aria-label="3D bullion and jewellery specimens">
          {SPECIMENS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === active}
              className={s.id === active ? 'on' : ''}
              onClick={() => setActive(s.id)}
            >
              {isTa ? vt.specimens[s.id] : s.label}
            </button>
          ))}
        </div>

        <div className="vault3d__tools">
          <button
            type="button"
            className={`vault3d__iconbtn ${showPins ? 'is-on' : ''}`}
            onClick={() => { setShowPins((v) => !v); setOpenPin(null) }}
            aria-label={showPins ? 'Hide inspection hotspots' : 'Show inspection hotspots'}
            title="Toggle hotspots"
          >
            <MapPin size={14} />
          </button>
          <button
            type="button"
            className="vault3d__iconbtn vault3d__lightbtn"
            onClick={cycleLighting}
            aria-label={`Lighting: ${currentLight.label} (click to switch)`}
            title={`Studio lighting: ${currentLight.label}`}
          >
            <SunMedium size={14} />
            <span>{isTa ? vt.lights[currentLight.id] : currentLight.label}</span>
          </button>
          <button type="button" className="vault3d__iconbtn" onClick={() => nudgeZoom(-0.7)} aria-label="Zoom in" title="Zoom in">
            <ZoomIn size={14} />
          </button>
          <button type="button" className="vault3d__iconbtn" onClick={() => nudgeZoom(0.7)} aria-label="Zoom out" title="Zoom out">
            <ZoomOut size={14} />
          </button>
          <button type="button" className="vault3d__iconbtn" onClick={resetView} aria-label="Reset 3D camera" title="Reset view">
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="vault3d__stage">
        <div ref={mountRef} className="vault3d__canvas" aria-label={`Interactive 3D ${current.label} configurator — drag to rotate`} />

        {showPins && (
          <div className="vault3d__pins" aria-label="Craftsmanship hotspots">
            {current.pins.map((pin, i) => {
              const isOpen = openPin === pin.id
              return (
                <div
                  key={pin.id}
                  ref={(node) => {
                    if (node) pinElsRef.current[pin.id] = node
                    else delete pinElsRef.current[pin.id]
                  }}
                  className={`vault3d__pin ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="vault3d__dot"
                    onClick={() => setOpenPin(isOpen ? null : pin.id)}
                    aria-expanded={isOpen}
                    aria-label={pin.title}
                  >
                    <span>{i + 1}</span>
                  </button>
                  {isOpen && (
                    <div className="vault3d__pop" role="dialog" aria-label={pin.title}>
                      <strong>{pin.title}</strong>
                      <p>{pin.desc}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="vault3d__hud">
        <div className="vault3d__meta">
          <strong className="tnum">{hudTag}</strong>
          <span>{current.sub}</span>
        </div>

        <div className="vault3d__controls">
          {current.hasGem && (
            <div className="vault3d__metals" role="radiogroup" aria-label="Gemstone selection">
              {GEMS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="radio"
                  aria-checked={g.id === gemId}
                  className={`vault3d__swatch ${g.id === gemId ? 'on' : ''}`}
                  onClick={() => setGemId(g.id)}
                  title={g.label}
                >
                  <i style={{ background: g.swatch }} />
                  <span>{isTa ? vt.gems[g.id] : g.short}</span>
                </button>
              ))}
            </div>
          )}

          <div className="vault3d__metals" role="radiogroup" aria-label="Gold finish">
            {METALS.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={m.id === metal}
                className={`vault3d__swatch ${m.id === metal ? 'on' : ''}`}
                onClick={() => setMetal(m.id)}
                title={m.label}
              >
                <i style={{ background: m.swatch }} />
                <span>{isTa ? vt.metals[m.id] : m.short}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
