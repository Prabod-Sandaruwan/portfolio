import { useEffect, useRef } from 'react'

export default function HomeBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    let disposeScene
    let cancelled = false

    async function initialize() {
      try {
        const THREE = await import('three')
        if (cancelled || !canvasRef.current) return

        const canvas = canvasRef.current
        let renderer

        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
          })
        } catch (error) {
          console.warn('The animated background is unavailable without WebGL.', error)
          return
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const compact = window.innerWidth < 760
        const width = window.innerWidth || 1280
        const height = window.innerHeight || 884
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setSize(width, height, false)
        renderer.setClearColor(0x000000, 0)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 1000)
        camera.position.z = 30

        scene.add(new THREE.AmbientLight('#ADC6FF', 0.45))
        const blueLight = new THREE.PointLight('#4D8EFF', 2.2, 80)
        blueLight.position.set(14, 10, 18)
        scene.add(blueLight)
        const amberLight = new THREE.PointLight('#DF7412', 1.6, 70)
        amberLight.position.set(-10, 8, 12)
        scene.add(amberLight)

        const dustCount = compact ? 240 : 460
        const dustPositions = new Float32Array(dustCount * 3)
        const dustColors = new Float32Array(dustCount * 3)
        const blue = new THREE.Color('#4D8EFF')
        const ice = new THREE.Color('#ADC6FF')
        const amber = new THREE.Color('#DF7412')

        for (let index = 0; index < dustCount; index += 1) {
          const offset = index * 3
          dustPositions[offset] = (Math.random() - 0.5) * 72
          dustPositions[offset + 1] = (Math.random() - 0.5) * 46
          dustPositions[offset + 2] = (Math.random() - 0.5) * 34 - 6
          const colorValue = Math.random()
          const color = colorValue < 0.55 ? blue : colorValue < 0.85 ? ice : amber
          dustColors[offset] = color.r
          dustColors[offset + 1] = color.g
          dustColors[offset + 2] = color.b
        }

        const dustGeometry = new THREE.BufferGeometry()
        dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
        dustGeometry.setAttribute('color', new THREE.BufferAttribute(dustColors, 3))
        const dustMaterial = new THREE.PointsMaterial({
          size: 0.18,
          vertexColors: true,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        const dustPoints = new THREE.Points(dustGeometry, dustMaterial)
        scene.add(dustPoints)

        const nodeCount = compact ? 56 : 96
        const nodePositions = new Float32Array(nodeCount * 3)
        const nodeVelocities = []

        for (let index = 0; index < nodeCount; index += 1) {
          const offset = index * 3
          nodePositions[offset] = (Math.random() - 0.5) * 44
          nodePositions[offset + 1] = (Math.random() - 0.5) * 26
          nodePositions[offset + 2] = (Math.random() - 0.5) * 14 - 2
          nodeVelocities.push({
            x: (Math.random() - 0.5) * 0.025,
            y: (Math.random() - 0.5) * 0.025,
            z: (Math.random() - 0.5) * 0.015,
          })
        }

        const nodeGeometry = new THREE.BufferGeometry()
        nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))
        const nodeMaterial = new THREE.PointsMaterial({
          color: '#ADC6FF',
          size: 0.28,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        scene.add(new THREE.Points(nodeGeometry, nodeMaterial))

        const maxLines = nodeCount * 10
        const linePositions = new Float32Array(maxLines * 6)
        const lineGeometry = new THREE.BufferGeometry()
        lineGeometry.setAttribute(
          'position',
          new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage),
        )
        const lineMaterial = new THREE.LineBasicMaterial({
          color: '#4D8EFF',
          transparent: true,
          opacity: 0.24,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        scene.add(new THREE.LineSegments(lineGeometry, lineMaterial))

        const shapeGroup = new THREE.Group()
        shapeGroup.position.set(11.2, 0.2, -3)
        shapeGroup.scale.setScalar(0.64)

        const coreGeometry = new THREE.IcosahedronGeometry(6.2, 2)
        const baseVertices = coreGeometry.attributes.position.array.slice()
        const wireMaterial = new THREE.MeshBasicMaterial({
          color: '#4D8EFF',
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        })
        const wireCore = new THREE.Mesh(coreGeometry, wireMaterial)
        shapeGroup.add(wireCore)

        const innerGeometry = new THREE.IcosahedronGeometry(4.4, 1)
        const innerMaterial = new THREE.MeshPhongMaterial({
          color: '#182F59',
          emissive: '#002E6A',
          specular: '#ADC6FF',
          shininess: 60,
          flatShading: true,
          transparent: true,
          opacity: 0.32,
        })
        const innerCore = new THREE.Mesh(innerGeometry, innerMaterial)
        shapeGroup.add(innerCore)

        const ringOne = new THREE.Mesh(
          new THREE.TorusGeometry(8.2, 0.045, 12, 110),
          new THREE.MeshBasicMaterial({ color: '#ADC6FF', transparent: true, opacity: 0.28 }),
        )
        ringOne.rotation.x = Math.PI / 2.5
        ringOne.rotation.y = Math.PI / 7
        shapeGroup.add(ringOne)

        const ringTwo = new THREE.Mesh(
          new THREE.TorusGeometry(9.6, 0.035, 12, 110),
          new THREE.MeshBasicMaterial({ color: '#DF7412', transparent: true, opacity: 0.22 }),
        )
        ringTwo.rotation.x = -Math.PI / 3
        ringTwo.rotation.y = -Math.PI / 5
        shapeGroup.add(ringTwo)

        const satelliteGeometry = new THREE.SphereGeometry(0.24, 16, 16)
        const satelliteOne = new THREE.Mesh(
          satelliteGeometry,
          new THREE.MeshBasicMaterial({ color: '#4D8EFF' }),
        )
        const satelliteTwo = new THREE.Mesh(
          satelliteGeometry,
          new THREE.MeshBasicMaterial({ color: '#FFB786' }),
        )
        ringOne.add(satelliteOne)
        ringTwo.add(satelliteTwo)
        scene.add(shapeGroup)

        let pulseStrength = 0
        let targetX = 0
        let targetY = 0
        let currentX = 0
        let currentY = 0
        let animationFrame = 0
        const startTime = performance.now()

        function render(time) {
          const elapsed = (time - startTime) / 1000
          currentX += (targetX - currentX) * 0.05
          currentY += (targetY - currentY) * 0.05
          pulseStrength *= 0.94

          const vertices = coreGeometry.attributes.position.array
          for (let index = 0; index < vertices.length; index += 3) {
            const x = baseVertices[index]
            const y = baseVertices[index + 1]
            const z = baseVertices[index + 2]
            const wave = Math.sin(x * 0.45 + elapsed * 1.6)
              * Math.cos(y * 0.45 + elapsed * 1.2)
              * (0.28 + pulseStrength * 0.65)
            const scale = 1 + wave * 0.12
            vertices[index] = x * scale
            vertices[index + 1] = y * scale
            vertices[index + 2] = z * scale
          }
          coreGeometry.attributes.position.needsUpdate = true

          wireMaterial.opacity = 0.22 + pulseStrength * 0.35
          wireCore.rotation.y = elapsed * 0.12 + currentX * 0.3
          wireCore.rotation.x = elapsed * 0.08 - currentY * 0.25
          innerCore.rotation.y = -elapsed * 0.16
          innerCore.rotation.z = elapsed * 0.1
          ringOne.rotation.z = elapsed * 0.18
          ringTwo.rotation.z = -elapsed * 0.14
          satelliteOne.position.set(Math.cos(elapsed * 0.9) * 8.2, Math.sin(elapsed * 0.9) * 8.2, 0)
          satelliteTwo.position.set(Math.cos(-elapsed * 0.7) * 9.6, Math.sin(-elapsed * 0.7) * 9.6, 0)
          shapeGroup.position.y = 0.5 + Math.sin(elapsed * 0.85) * 0.4

          const positions = nodeGeometry.attributes.position.array
          for (let index = 0; index < nodeCount; index += 1) {
            const offset = index * 3
            const velocity = nodeVelocities[index]
            positions[offset] += velocity.x * (1 + pulseStrength * 3)
            positions[offset + 1] += velocity.y * (1 + pulseStrength * 3)
            positions[offset + 2] += velocity.z * (1 + pulseStrength * 3)
            if (positions[offset] > 22 || positions[offset] < -22) velocity.x *= -1
            if (positions[offset + 1] > 13 || positions[offset + 1] < -13) velocity.y *= -1
            if (positions[offset + 2] > 7 || positions[offset + 2] < -9) velocity.z *= -1
          }
          nodeGeometry.attributes.position.needsUpdate = true

          let lineCount = 0
          for (let first = 0; first < nodeCount; first += 1) {
            const firstOffset = first * 3
            for (let second = first + 1; second < nodeCount; second += 1) {
              if (lineCount >= maxLines) break
              const secondOffset = second * 3
              const dx = positions[firstOffset] - positions[secondOffset]
              const dy = positions[firstOffset + 1] - positions[secondOffset + 1]
              const dz = positions[firstOffset + 2] - positions[secondOffset + 2]
              if (dx * dx + dy * dy + dz * dz >= 46) continue

              const lineOffset = lineCount * 6
              linePositions[lineOffset] = positions[firstOffset]
              linePositions[lineOffset + 1] = positions[firstOffset + 1]
              linePositions[lineOffset + 2] = positions[firstOffset + 2]
              linePositions[lineOffset + 3] = positions[secondOffset]
              linePositions[lineOffset + 4] = positions[secondOffset + 1]
              linePositions[lineOffset + 5] = positions[secondOffset + 2]
              lineCount += 1
            }
          }
          lineGeometry.setDrawRange(0, lineCount * 2)
          lineGeometry.attributes.position.needsUpdate = true

          dustPoints.rotation.y = elapsed * 0.025 + currentX * 0.1
          dustPoints.rotation.x = elapsed * 0.012 - currentY * 0.06
          camera.position.x = currentX * 1.4
          camera.position.y = -currentY * 0.9
          camera.lookAt(0, 0, 0)
          renderer.render(scene, camera)

          if (!reducedMotion && !document.hidden) {
            animationFrame = window.requestAnimationFrame(render)
          }
        }

        function resize() {
          const nextWidth = window.innerWidth || 1280
          const nextHeight = window.innerHeight || 884
          camera.aspect = nextWidth / nextHeight
          camera.updateProjectionMatrix()
          renderer.setSize(nextWidth, nextHeight, false)
          if (reducedMotion) render(performance.now())
        }

        function movePointer(event) {
          targetX = (event.clientX / (window.innerWidth || 1) - 0.5) * 2
          targetY = (event.clientY / (window.innerHeight || 1) - 0.5) * 2
        }

        function pulse() {
          if (!reducedMotion) pulseStrength = 1
        }

        function visibilityChange() {
          if (document.hidden) {
            window.cancelAnimationFrame(animationFrame)
          } else if (!reducedMotion) {
            animationFrame = window.requestAnimationFrame(render)
          }
        }

        window.addEventListener('resize', resize)
        window.addEventListener('pointermove', movePointer, { passive: true })
        window.addEventListener('click', pulse)
        document.addEventListener('visibilitychange', visibilityChange)
        render(startTime)

        disposeScene = () => {
          cancelled = true
          window.cancelAnimationFrame(animationFrame)
          window.removeEventListener('resize', resize)
          window.removeEventListener('pointermove', movePointer)
          window.removeEventListener('click', pulse)
          document.removeEventListener('visibilitychange', visibilityChange)

          const geometries = new Set()
          const materials = new Set()
          scene.traverse((object) => {
            if (object.geometry) geometries.add(object.geometry)
            if (Array.isArray(object.material)) {
              object.material.forEach((material) => materials.add(material))
            } else if (object.material) {
              materials.add(object.material)
            }
          })
          geometries.forEach((geometry) => geometry.dispose())
          materials.forEach((material) => material.dispose())
          renderer.dispose()
        }
      } catch (error) {
        if (!cancelled) {
          console.error('The animated background failed to initialize.', error)
        }
      }
    }

    initialize()
    return () => {
      cancelled = true
      disposeScene?.()
    }
  }, [])

  return <canvas className="editorial-background-canvas" ref={canvasRef} aria-hidden="true" />
}
