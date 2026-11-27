import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

/* Football: high-res sphere, vertex-coloured by distance to the 12 pentagon centres (icosahedron vertices),
   with thin seams along the hexagon borders. */
function useBallGeometry() {
  return useMemo(() => {
    const geo = new THREE.SphereGeometry(1, 128, 96)
    const ico = new THREE.IcosahedronGeometry(1, 0)
    const pos = ico.attributes.position
    const centres = []
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i).normalize()
      if (!centres.some(c => c.distanceTo(v) < 1e-3)) centres.push(v)
    }
    // hexagon centres = icosahedron face centres
    const faces = []
    for (let i = 0; i < pos.count; i += 3) {
      const a = new THREE.Vector3().fromBufferAttribute(pos, i), b = new THREE.Vector3().fromBufferAttribute(pos, i + 1), c = new THREE.Vector3().fromBufferAttribute(pos, i + 2)
      faces.push(a.add(b).add(c).normalize())
    }
    const all = [...centres.map(c => [c, 0]), ...faces.map(f => [f, 1])]
    const p = geo.attributes.position, col = new Float32Array(p.count * 3), v = new THREE.Vector3()
    const black = new THREE.Color('#111827'), white = new THREE.Color('#f8fafc'), seam = new THREE.Color('#94a3b8')
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize()
      let d1 = 9, d2 = 9, k = 0
      for (const [c, kind] of all) { const d = v.angleTo(c); if (d < d1) { d2 = d1; d1 = d; k = kind } else if (d < d2) d2 = d }
      let c = k === 0 ? black : white
      if (d2 - d1 < 0.025) c = seam
      col.set([c.r, c.g, c.b], i * 3)
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return geo
  }, [])
}

function Ball({ scale = 1 }) {
  const ref = useRef(), geo = useBallGeometry()
  useFrame((st, dt) => {
    ref.current.rotation.y += dt * 0.6
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, st.pointer.y * 0.5 + 0.3, 0.05)
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, st.pointer.x * 0.25, 0.05)
  })
  return <mesh ref={ref} geometry={geo} scale={scale} castShadow>
    <meshStandardMaterial vertexColors roughness={0.38} metalness={0.05} />
  </mesh>
}

function Orbit() {
  const ref = useRef()
  useFrame((_, dt) => { ref.current.rotation.z += dt * 0.25 })
  return <group ref={ref} rotation={[1.25, 0.2, 0]}>
    <mesh><torusGeometry args={[1.7, 0.012, 16, 160]} /><meshBasicMaterial color="#19539a" transparent opacity={0.5} /></mesh>
    <mesh position={[1.7, 0, 0]}><sphereGeometry args={[0.06, 24, 24]} /><meshBasicMaterial color="#facc15" /></mesh>
    <mesh rotation={[0, 0, 1]}><torusGeometry args={[2.05, 0.006, 16, 160]} /><meshBasicMaterial color="#15803d" transparent opacity={0.35} /></mesh>
  </group>
}

export function HeroBall() {
  return <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.4], fov: 38 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}>
    <ambientLight intensity={0.75} />
    <directionalLight position={[3, 4, 5]} intensity={2.2} />
    <directionalLight position={[-4, -2, 2]} intensity={0.6} color="#9cc4ff" />
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.9}>
      <Ball />
      <Orbit />
    </Float>
    <ContactShadows position={[0, -1.75, 0]} opacity={0.28} scale={6} blur={2.6} far={3} />
  </Canvas>
}

/* Pitch with player-zone marker */
function pitchTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 680
  const g = c.getContext('2d')
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#1f8a4c' : '#23965a'; g.fillRect(i * c.width / 12, 0, c.width / 12 + 1, c.height) }
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5
  const m = 28, W = c.width - 2 * m, H = c.height - 2 * m
  g.strokeRect(m, m, W, H); g.beginPath(); g.moveTo(c.width / 2, m); g.lineTo(c.width / 2, c.height - m); g.stroke()
  g.beginPath(); g.arc(c.width / 2, c.height / 2, 80, 0, 7); g.stroke()
  const box = (x, dir) => { g.strokeRect(dir > 0 ? x : x - 150, c.height / 2 - 180, 150, 360); g.strokeRect(dir > 0 ? x : x - 55, c.height / 2 - 85, 55, 170) }
  box(m, 1); box(c.width - m, -1)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

function Marker({ x, y }) {
  const ring = useRef(), pin = useRef()
  useFrame(st => {
    const t = st.clock.elapsedTime
    const s = 1 + (t % 1.6) / 1.6 * 2.2
    ring.current.scale.set(s, s, s); ring.current.material.opacity = 0.75 * (1 - (t % 1.6) / 1.6)
    pin.current.position.y = 0.32 + Math.sin(t * 2.4) * 0.05
  })
  const px = x * 6, pz = y * 4
  return <group position={[px, 0.01, pz]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.75, 48]} /><meshBasicMaterial color="#facc15" transparent opacity={0.28} /></mesh>
    <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.28, 0.34, 48]} /><meshBasicMaterial color="#ffffff" transparent /></mesh>
    <group ref={pin}>
      <mesh castShadow><sphereGeometry args={[0.16, 32, 32]} /><meshStandardMaterial color="#19539a" emissive="#19539a" emissiveIntensity={0.4} /></mesh>
      <mesh position={[0, -0.17, 0]}><cylinderGeometry args={[0.02, 0.02, 0.3, 12]} /><meshStandardMaterial color="#ffffff" /></mesh>
    </group>
  </group>
}

function PitchScene({ x, y }) {
  const tex = useMemo(pitchTexture, [])
  const grp = useRef()
  useFrame(st => { grp.current.rotation.y = THREE.MathUtils.lerp(grp.current.rotation.y, st.pointer.x * 0.25, 0.05) })
  return <group ref={grp}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[12, 8]} /><meshStandardMaterial map={tex} roughness={0.9} />
    </mesh>
    <mesh position={[0, -0.12, 0]}><boxGeometry args={[12.4, 0.22, 8.4]} /><meshStandardMaterial color="#14532d" /></mesh>
    <Marker x={x} y={y} />
  </group>
}

export function Pitch3D({ zone }) {
  return <Canvas dpr={[1, 2]} shadows camera={{ position: [0, 8.4, 9.6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.9} />
    <directionalLight position={[4, 8, 4]} intensity={1.6} castShadow />
    <PitchScene x={zone.x} y={zone.y} />
  </Canvas>
}
