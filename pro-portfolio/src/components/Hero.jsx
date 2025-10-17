import { Canvas } from '@react-three/fiber'
import { OrbitControls, TorusKnot } from '@react-three/drei'

function Scene(){
  return (
    <mesh>
      <TorusKnot args={[1,0.4,128,32]}>
        <meshStandardMaterial metalness={0.6} roughness={0.2} color="#2563eb" />
      </TorusKnot>
    </mesh>
  )
}

export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center py-12">
      <div>
        <h1 className="text-4xl font-extrabold mb-4">Hi, I'm Your Name</h1>
        <p className="text-lg text-gray-700 mb-6">I build modern web experiences with React, 3D and great UX.</p>
        <a href="#projects" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow">See my work</a>
      </div>
      <div className="h-72 rounded-xl shadow-lg overflow-hidden">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} />
          <Scene />
          <OrbitControls enableZoom={false} autoRotate />
        </Canvas>
      </div>
    </section>
  )
}
