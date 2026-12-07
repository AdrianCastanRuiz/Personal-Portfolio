import React, { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Decal, useTexture } from '@react-three/drei'
import CanvasLoader from '../Loader'
import CanvasGuard, { watchContextLoss } from './CanvasGuard'
import BallFallback from './BallFallback'

const BALL_RADIUS = 48 // px: the orthographic camera maps 1 unit to 1 px
const DRAG_SPEED = 0.03 // radians per dragged px

const randomTilt = (max) => (Math.random() * 2 - 1) * max

const Ball = ({ icon, position }) => {
  const group = useRef()
  const lastPointer = useRef(null)
  const invalidate = useThree((state) => state.invalidate)
  const decal = useTexture(icon)
  const [tilt] = useState(() => [randomTilt(0.125), randomTilt(0.125), randomTilt(0.05)])

  const handleDown = (e) => {
    e.stopPropagation()
    e.target.setPointerCapture(e.pointerId)
    lastPointer.current = [e.clientX, e.clientY]
  }

  const handleMove = (e) => {
    if (!lastPointer.current) return
    const [x, y] = lastPointer.current
    group.current.rotateOnWorldAxis({ x: 0, y: 1, z: 0 }, (e.clientX - x) * DRAG_SPEED)
    group.current.rotateOnWorldAxis({ x: 1, y: 0, z: 0 }, (e.clientY - y) * DRAG_SPEED)
    lastPointer.current = [e.clientX, e.clientY]
    invalidate()
  }

  const handleEnd = () => {
    lastPointer.current = null
  }

  return (
    <group position={position}>
      <group ref={group} rotation={tilt}>
        <mesh
          scale={BALL_RADIUS}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleEnd}
          onPointerCancel={handleEnd}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color='#fff8eb'
            polygonOffset
            polygonOffsetFactor={-5}
            flatShading
          />
          <Decal
            position={[0, 0, 1]}
            rotation={[2 * Math.PI, 0, 6.25]}
            scale={[1.5, 1.5, 1]}
            flatShading
            map={decal}
          />
        </mesh>
      </group>
    </group>
  )
}

const Balls = ({ technologies, positions, onReady }) => {
  useEffect(() => {
    onReady?.()
  }, [onReady])

  return technologies.map(({ name, icon }, index) => (
    <Ball key={name} icon={icon} position={positions[index]} />
  ))
}

const BallGrid = ({ technologies, gridRef, children }) => (
  <div ref={gridRef} className='relative flex flex-row flex-wrap justify-center gap-10'>
    {technologies.map(({ name, icon }) => (
      <div className='w-28 h-28' key={name} role='img' aria-label={name}>
        {!children && <BallFallback icon={icon} />}
      </div>
    ))}
    {children && <div className='absolute inset-0'>{children}</div>}
  </div>
)

// All the balls share one canvas: browsers cap the live WebGL contexts (16 in
// Chrome), so one canvas per ball makes the oldest ones on the page go blank.
// The DOM cells do the layout and each ball is placed on top of its cell.
const BallsScene = ({ technologies, ready, fail }) => {
  const gridRef = useRef()
  const [positions, setPositions] = useState(null)

  useLayoutEffect(() => {
    const grid = gridRef.current
    const measure = () =>
      setPositions(
        technologies.map((_, index) => {
          const cell = grid.children[index]
          return [
            cell.offsetLeft + cell.offsetWidth / 2 - grid.offsetWidth / 2,
            grid.offsetHeight / 2 - cell.offsetTop - cell.offsetHeight / 2,
            0,
          ]
        })
      )

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [technologies])

  return (
    <BallGrid technologies={technologies} gridRef={gridRef}>
      <Canvas
        orthographic
        frameloop='demand'
        camera={{ position: [0, 0, 500], zoom: 1, near: 0.1, far: 1000 }}
        style={{ touchAction: 'pan-y' }}
        onCreated={(state) => watchContextLoss(state, fail)}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[0.3, 1, 1]} intensity={1.5} />
        <Suspense fallback={<CanvasLoader />}>
          {positions && (
            <Balls technologies={technologies} positions={positions} onReady={ready} />
          )}
        </Suspense>
      </Canvas>
    </BallGrid>
  )
}

const BallsCanvas = ({ technologies }) => (
  <CanvasGuard fallback={<BallGrid technologies={technologies} />}>
    {({ ready, fail }) => (
      <BallsScene technologies={technologies} ready={ready} fail={fail} />
    )}
  </CanvasGuard>
)

export default BallsCanvas
