import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { Smartphone, Zap, Award, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

// Procedural 3D Phone Model
function PhoneModel() {
  const phoneRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (phoneRef.current) {
      // Float up and down
      phoneRef.current.position.y = Math.sin(time * 0.8) * 0.15;
      // Continuous slow rotation
      phoneRef.current.rotation.y = time * 0.25;
      phoneRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group ref={phoneRef} scale={1.2}>
      {/* Phone Case/Chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.8, 3.6, 0.15]} />
        <meshStandardMaterial 
          color="#151515" 
          metalness={0.9} 
          roughness={0.15} 
        />
      </mesh>

      {/* Screen Frame Bezel (Slightly smaller, offset forward) */}
      <mesh position={[0, 0, 0.08]} castShadow>
        <planeGeometry args={[1.68, 3.48]} />
        <meshStandardMaterial 
          color="#070707"
          roughness={0.1}
        />
      </mesh>

      {/* Glowing Screen UI Panel (Slightly offset forward) */}
      <mesh position={[0, 0, 0.082]}>
        <planeGeometry args={[1.62, 3.4]} />
        {/* Glow shader or simple emissive color gradient */}
        <meshStandardMaterial 
          color="#0d0d0d"
          emissive="#e6fd52"
          emissiveIntensity={0.06}
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>

      {/* Dynamic Screen Content: Let's draw detailed lines for stats */}
      {/* Top Header Bar */}
      <mesh position={[0, 1.4, 0.085]}>
        <planeGeometry args={[1.3, 0.08]} />
        <meshBasicMaterial color="#e6fd52" opacity={0.8} transparent />
      </mesh>

      {/* Circular Bio-Meter */}
      <group position={[0, 0.4, 0.085]}>
        <mesh>
          <torusGeometry args={[0.45, 0.04, 8, 32]} />
          <meshBasicMaterial color="#333" />
        </mesh>
        <mesh>
          <torusGeometry args={[0.45, 0.04, 8, 32, Math.PI * 1.4]} />
          <meshBasicMaterial color="#e6fd52" />
        </mesh>
      </group>

      {/* Core Activity Blocks */}
      <mesh position={[0, -0.4, 0.085]}>
        <planeGeometry args={[1.3, 0.25]} />
        <meshBasicMaterial color="#222" />
      </mesh>
      <mesh position={[0, -0.75, 0.085]}>
        <planeGeometry args={[1.3, 0.25]} />
        <meshBasicMaterial color="#222" />
      </mesh>
      <mesh position={[0, -1.1, 0.085]}>
        <planeGeometry args={[1.3, 0.25]} />
        <meshBasicMaterial color="#222" />
      </mesh>

      {/* Camera Notch top */}
      <mesh position={[0, 1.6, 0.085]}>
        <cylinderGeometry args={[0.04, 0.04, 0.12, 16]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#000" metalness={0.9} />
      </mesh>
    </group>
  );
}

export default function MobileApp() {
  return (
    <section className="relative py-32 bg-bg-dark overflow-hidden border-t border-white/5">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-brand/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-7 text-left flex flex-col justify-center">
          <span className="text-xs font-bold text-brand uppercase tracking-widest mb-4 block">
            Digital Locker
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight leading-none">
            AURA FIT IN <br />
            <span className="text-gradient-brand">YOUR POCKET</span>
          </h2>
          
          <p className="text-white/60 text-lg font-light leading-relaxed mb-10 max-w-xl">
            Download our luxury application to check schedule availability, book personal coaching slots, audit daily calorie goals, and track your biometrics in real time.
          </p>

          {/* Features bullet list */}
          <div className="flex flex-col gap-5 mb-12 max-w-lg">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-brand/10 border border-brand/20 text-brand rounded-xl">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Real-time Biometrics Sync</h4>
                <p className="text-white/40 text-sm font-light mt-0.5">Integrate with Apple Watch and Garmin to audit performance directly.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-brand/10 border border-brand/20 text-brand rounded-xl">
                <Calendar size={18} />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Instant Class Bookings</h4>
                <p className="text-white/40 text-sm font-light mt-0.5">Reserve premium lifting bays, group zones, or sauna lockers in 2 taps.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-brand/10 border border-brand/20 text-brand rounded-xl">
                <Award size={18} />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Aura Level Achievements</h4>
                <p className="text-white/40 text-sm font-light mt-0.5">Accumulate reward points for consistency to spend at the luxury protein bar.</p>
              </div>
            </div>
          </div>

          {/* App Stores */}
          <div className="flex flex-wrap gap-4">
            <a 
              href="#" 
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all duration-300"
            >
              <Smartphone size={20} className="text-brand" />
              <div className="text-left">
                <span className="text-[10px] text-white/40 uppercase font-semibold block tracking-wider">Download on the</span>
                <span className="text-sm font-bold text-white block -mt-0.5">App Store</span>
              </div>
            </a>

            <a 
              href="#" 
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all duration-300"
            >
              <Smartphone size={20} className="text-brand" />
              <div className="text-left">
                <span className="text-[10px] text-white/40 uppercase font-semibold block tracking-wider">Get it on</span>
                <span className="text-sm font-bold text-white block -mt-0.5">Google Play</span>
              </div>
            </a>
          </div>

        </div>

        {/* Right Side: R3F Canvas containing 3D phone */}
        <div className="lg:col-span-5 relative w-full h-[500px] flex items-center justify-center pointer-events-none select-none">
          {/* Back Glowing light */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-brand/10 filter blur-3xl -z-10" />

          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 5, 5]} intensity={1} color="#fff" />
            <pointLight position={[-5, -5, -5]} intensity={0.5} color="#e6fd52" />
            
            <PhoneModel />

            <Sparkles count={40} scale={4} size={1} speed={0.5} color="#e6fd52" opacity={0.3} />
          </Canvas>
        </div>

      </div>
    </section>
  );
}
