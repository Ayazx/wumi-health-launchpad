import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const Brain = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      // Get mouse position (normalized to -1 to 1)
      const x = state.mouse.x;
      const y = state.mouse.y;
      
      // Rotate brain based on mouse position
      meshRef.current.rotation.y = x * 0.5;
      meshRef.current.rotation.x = y * 0.3;
      
      // Add subtle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group>
      {/* Main brain shape */}
      <Sphere ref={meshRef} args={[2, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#2EB597"
          opacity={0.7}
          transparent
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.2}
        />
      </Sphere>
      
      {/* Inner glow */}
      <Sphere args={[1.8, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#2EB597"
          opacity={0.3}
          transparent
          distort={0.5}
          speed={3}
          roughness={0}
          metalness={0}
        />
      </Sphere>
      
      {/* Outer particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Sphere
          key={i}
          args={[0.05, 8, 8]}
          position={[
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 6,
          ]}
        >
          <meshBasicMaterial color="#FFB13B" opacity={0.6} transparent />
        </Sphere>
      ))}
    </group>
  );
};

const BrainAnimation = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FFB13B" />
        <Brain />
      </Canvas>
    </div>
  );
};

export default BrainAnimation;