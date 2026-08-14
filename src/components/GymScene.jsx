import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Dumbbell Mesh Component
function Dumbbell({ position, rotation, scale = 1, speed = 0.5 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = rotation[0] + Math.sin(time * speed) * 0.2;
      meshRef.current.rotation.y = rotation[1] + time * speed * 0.15;
      meshRef.current.rotation.z = rotation[2] + Math.cos(time * speed) * 0.2;
      // Soft floating up and down
      meshRef.current.position.y = position[1] + Math.sin(time * speed * 0.8) * 0.15;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Dumbbell Handle */}
      <mesh>
        <cylinderGeometry args={[0.08, 0.08, 1.8, 16]} />
        <meshStandardMaterial 
          metalness={0.9} 
          roughness={0.1} 
          color="#3a3a3a" 
        />
      </mesh>
      
      {/* Weight Plates Left */}
      <group position={[0, -0.7, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.25, 32]} />
          <meshStandardMaterial metalness={0.8} roughness={0.3} color="#151515" />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
          <meshStandardMaterial metalness={0.85} roughness={0.35} color="#1e1e1e" />
        </mesh>
        {/* Ring Detail */}
        <mesh position={[0, 0.15, 0]}>
          <torusGeometry args={[0.46, 0.02, 8, 32]} />
          <meshStandardMaterial metalness={0.95} roughness={0.05} color="#e6fd52" />
        </mesh>
      </group>

      {/* Weight Plates Right */}
      <group position={[0, 0.7, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.25, 32]} />
          <meshStandardMaterial metalness={0.8} roughness={0.3} color="#151515" />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
          <meshStandardMaterial metalness={0.85} roughness={0.35} color="#1e1e1e" />
        </mesh>
        {/* Ring Detail */}
        <mesh position={[0, -0.15, 0]}>
          <torusGeometry args={[0.46, 0.02, 8, 32]} />
          <meshStandardMaterial metalness={0.95} roughness={0.05} color="#e6fd52" />
        </mesh>
      </group>
    </group>
  );
}

// Procedural Weight Plate Component
function WeightPlate({ position, rotation, scale = 1, speed = 0.4 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation[1] + time * speed * 0.2;
      meshRef.current.rotation.x = rotation[0] + Math.sin(time * speed * 0.7) * 0.1;
      meshRef.current.position.y = position[1] + Math.cos(time * speed) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.15, 32]} />
        <meshStandardMaterial metalness={0.85} roughness={0.3} color="#1a1a1a" />
      </mesh>
      {/* Inner Rim Detail */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.09]}>
        <torusGeometry args={[0.62, 0.015, 8, 32]} />
        <meshStandardMaterial metalness={0.9} roughness={0.1} color="#e6fd52" />
      </mesh>
      {/* Inner Hole */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.18, 16]} />
        <meshStandardMaterial metalness={0.95} roughness={0.05} color="#333" />
      </mesh>
    </group>
  );
}

// Cinematic Spotlight Cones
function SpotlightCones() {
  const lightRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(time * 0.5) * 2;
    }
  });

  return (
    <group>
      <spotLight
        ref={lightRef}
        position={[2, 6, 2]}
        angle={0.4}
        penumbra={0.8}
        intensity={100}
        color="#e6fd52"
        castShadow
      />
      <spotLight
        position={[-4, 6, -2]}
        angle={0.5}
        penumbra={1}
        intensity={80}
        color="#ffffff"
      />
    </group>
  );
}

// Interactive Parallax Mouse Tracker
function InteractiveGroup({ children }) {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      // Smooth interpolation for mouse movements
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.current.x * 0.15, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.current.y * 0.15, 0.05);
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function GymScene() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-bg-dark">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight position={[0, 10, 5]} intensity={0.5} color="#fff" />
        <pointLight position={[0, -5, 5]} intensity={0.3} color="#e6fd52" />

        <SpotlightCones />

        <InteractiveGroup>
          {/* Main Floating Dumbbell */}
          <Dumbbell 
            position={[2, 0.8, -1]} 
            rotation={[0.3, 0.5, 0.8]} 
            scale={0.8} 
            speed={0.4}
          />
          {/* Secondary Floating Dumbbell */}
          <Dumbbell 
            position={[-2.8, -1.2, 0.5]} 
            rotation={[-0.4, 0.8, -0.6]} 
            scale={0.65} 
            speed={0.6}
          />
          {/* Weight Plate 1 */}
          <WeightPlate 
            position={[-2.2, 1.8, -2.5]} 
            rotation={[0.6, -0.4, 0.2]} 
            scale={0.7} 
            speed={0.35}
          />
          {/* Weight Plate 2 */}
          <WeightPlate 
            position={[2.5, -1.8, -1.5]} 
            rotation={[-0.5, 0.6, -0.4]} 
            scale={0.9} 
            speed={0.5}
          />
        </InteractiveGroup>

        {/* Ambient dust sparkles */}
        <Sparkles 
          count={120} 
          scale={[10, 8, 10]} 
          size={1.5} 
          speed={0.6} 
          color="#e6fd52" 
          opacity={0.4} 
        />
        <Sparkles 
          count={80} 
          scale={[12, 10, 12]} 
          size={1} 
          speed={0.4} 
          color="#ffffff" 
          opacity={0.3} 
        />
      </Canvas>

      {/* Luxury Cinematic Vignette & Bottom Overlay */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" 
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(5,5,5,0.7) 70%, rgba(5,5,5,1) 100%)'
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg-dark to-transparent pointer-events-none" />
    </div>
  );
}
