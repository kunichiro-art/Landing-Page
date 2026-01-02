
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Stars, Environment, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = ({ count = 2000 }) => {
  const points = useRef<THREE.Points>(null!);
  
  const particles = React.useMemo(() => {
    const temp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 10;
      temp[i * 3 + 1] = (Math.random() - 0.5) * 10;
      temp[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    points.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    points.current.rotation.x = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <Points ref={points} positions={particles} stride={3}>
      <PointMaterial
        transparent
        color="#C5A059"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const AbstractCore = () => {
  const ref = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.2;
    ref.current.rotation.z = t * 0.1;
  });

  return (
    <group>
      <Sphere ref={ref} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#111"
          envMapIntensity={2}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={1}
        />
      </Sphere>
      <Torus args={[1.5, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={2} />
      </Torus>
      <Torus args={[1.7, 0.01, 16, 100]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={1} transparent opacity={0.3} />
      </Torus>
    </group>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <color attach="background" args={['#000']} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#C5A059" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#4F46E5" />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
           <AbstractCore />
        </Float>
        
        <ParticleField count={3000} />
        
        <Environment preset="night" />
        <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

export const CreativeCoreScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0 bg-black">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#C5A059" />
        <Environment preset="studio" />
        
        <Float rotationIntensity={1} floatIntensity={0.5} speed={2}>
           <Torus args={[1, 0.05, 16, 100]}>
             <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} emissive="#C5A059" emissiveIntensity={0.5} />
           </Torus>
           <Sphere args={[0.4, 32, 32]}>
              <meshStandardMaterial color="#FFF" metalness={1} roughness={0} />
           </Sphere>
           <ParticleField count={500} />
        </Float>
      </Canvas>
    </div>
  );
}
