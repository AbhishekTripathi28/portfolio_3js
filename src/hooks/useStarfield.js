import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { PLANET_B64 } from '../components/planet_b64'
import HeroParallaxBackground from '../components/HeroParallaxBackground'


function loadPlanetTexture(key) {
  return new Promise(resolve => {
    const loader = new THREE.TextureLoader()
    loader.load(PLANET_B64[key], tex => {
      tex.minFilter = THREE.LinearFilter
      tex.magFilter = THREE.LinearFilter
      resolve(tex)
    })
  })
}

export function useStarfield(canvasRef) {
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x04050e, 0.03)

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    const layers = []
    const nebulaMats = []

    function makePlanetLayer(count, spread, spriteSize, texture, z) {
      const geo = new THREE.BufferGeometry()
      const pos = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spread
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread
        pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.4 + z
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const mat = new THREE.PointsMaterial({
        size: spriteSize,
        map: texture,
        transparent: true,
        opacity: 0.03,
        alphaTest: 0.01,
        sizeAttenuation: true,
        depthWrite: false,
      })
      const pts = new THREE.Points(geo, mat)
      scene.add(pts)
      return { pts, mat }
    }

    function makeNebula(x, y, z, color, r) {
      const geo = new THREE.PlaneGeometry(r, r)
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true, opacity: 0.07,
        blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      scene.add(mesh)
      nebulaMats.push(mat)
    }

    makeNebula(-8, 4, -25, '#000000', 28)
    makeNebula(10, -3, -30, '#000000', 24)
    makeNebula(2, 7, -18, '#000000', 20)

    let rafId

    Promise.all([
      loadPlanetTexture('small'),
      loadPlanetTexture('medium'),
      loadPlanetTexture('large'),
    ]).then(([texSmall, texMedium, texLarge]) => {
      layers.push(makePlanetLayer(500, 80, 0.20, texSmall, -20))
      layers.push(makePlanetLayer(180, 50, 0.42, texMedium, -5))
      layers.push(makePlanetLayer(50, 25, 0.88, texLarge, 5))

      layers.forEach(({ mat }, i) => {
        const target = [0.55, 0.72, 0.90][i]
        setTimeout(() => {
          let o = 0
          const go = () => {
            o = Math.min(o + 0.008, target)
            mat.opacity = o
            if (o < target) requestAnimationFrame(go)
          }
          go()
        }, i * 300 + 200)
      })
    })

    const onMouse = e => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()

    const loop = () => {
      rafId = requestAnimationFrame(loop)
      const t = clock.getElapsedTime()
      const m = mouseRef.current
      m.tx += (m.x - m.tx) * 0.04
      m.ty += (m.y - m.ty) * 0.04

      const speeds = [0.05, 0.13, 0.26]
      layers.forEach(({ pts }, i) => {
        pts.rotation.y = m.tx * speeds[i]
        pts.rotation.x = -m.ty * speeds[i] * 0.6
        pts.rotation.z = t * 0.004 * (i + 1)
      })

      nebulaMats.forEach((mat, i) => {
        mat.opacity = 0.06 + Math.sin(t * 0.3 + i * 1.4) * 0.02
      })

      renderer.render(scene, camera)
    }
    loop()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [canvasRef])
}
