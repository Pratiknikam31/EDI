import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import DNAHelix from './DNAHelix';

const DNAHelixBackground = ({ className = 'opacity-40' }) => {
  return (
    <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}>
      <Canvas 
        camera={{ position: [0, 0, 3], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} /> 
          <pointLight position={[5, 5, 5]} intensity={0.5} color="#2dd4bf" />
          <pointLight position={[-5, -5, -5]} intensity={0.4} color="#10b981" />
          <Environment preset="city" />

          <DNAHelix />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default DNAHelixBackground;