import React, { useRef, useMemo } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import { Line, Tube } from '@react-three/drei';
import * as THREE from 'three';
import { PointsMaterial } from 'three';

extend({ PointsMaterial });

const DNAHelix = () => {
  const helixRef = useRef();

  
  const segments = 3000; 
  const diameter = 2; 
  const radius = diameter / 2; 

  const pitch = 3.4; 
  const risePerBasePair = 0.34; 

  
  const totalTurns = 25; 
  const height = totalTurns * pitch; 
  const tubeRadius = 0.03; 
  const radialSegments = 6;

  
  const primaryColor = new THREE.Color('#00bcd4'); 
  const secondaryColor = new THREE.Color('#20b2aa'); 


  
  const pathPoints1 = useMemo(() => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const currentHeightFraction = i / segments;
      const y = currentHeightFraction * height - height / 2; 

      
      const t = (y / pitch) * (Math.PI * 2);

      const x = radius * Math.cos(t);
      const z = radius * Math.sin(t);
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(points);
  }, [segments, radius, height, pitch]);

  
  const pathPoints2 = useMemo(() => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const currentHeightFraction = i / segments;
      const y = currentHeightFraction * height - height / 2;

      const t = (y / pitch) * (Math.PI * 2);

      const x = radius * Math.cos(t + Math.PI); 
      const z = radius * Math.sin(t + Math.PI);
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(points);
  }, [segments, radius, height, pitch]);


  
  const basePairs = useMemo(() => {
    const bases = [];
    
    const numBasePairsPerTurn = Math.round(pitch / risePerBasePair);
    const totalBasePairs = totalTurns * numBasePairsPerTurn;

    for (let i = 0; i <= totalBasePairs; i++) {
      const y = i * risePerBasePair - height / 2;
      if (y > height / 2) break; 

      const t = (y / pitch) * (Math.PI * 2); 

      const p1 = new THREE.Vector3(radius * Math.cos(t), y, radius * Math.sin(t));
      const p2 = new THREE.Vector3(radius * Math.cos(t + Math.PI), y, radius * Math.sin(t + Math.PI));

      bases.push([p1, p2]);
    }
    return bases;
  }, [radius, height, pitch, risePerBasePair, totalTurns]);


  
  const sparklePoints = useMemo(() => {
    const allHelixPoints = [...pathPoints1.getPoints(segments), ...pathPoints2.getPoints(segments)];
    return allHelixPoints.filter((_, i) => i % 20 === 0); 
  }, [pathPoints1, pathPoints2, segments]);


  
  useFrame((state, delta) => {
    if (helixRef.current) {
      helixRef.current.rotation.y += delta * 0.06; 
    }
  });

  return (
    <group ref={helixRef}>
      {/* First Helix Strand (Tube) */}
      <Tube args={[pathPoints1, segments, tubeRadius, radialSegments, false]}>
        <meshBasicMaterial
          attach="material"
          color={primaryColor}
          transparent
          opacity={0.6}
        />
      </Tube>

      {/* Second Helix Strand (Tube) */}
      <Tube args={[pathPoints2, segments, tubeRadius, radialSegments, false]}>
        <meshBasicMaterial
          attach="material"
          color={secondaryColor}
          transparent
          opacity={0.6}
        />
      </Tube>

      {/* Base Pairs (Rungs) */}
      {basePairs.map((pair, index) => (
        <Line
          key={index}
          points={pair}
          lineWidth={1}
          color={primaryColor}
          transparent
          opacity={0.5}
        />
      ))}

      {/* Sparkle Points */}
      <points>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attach="attributes-position"
            count={sparklePoints.length}
            array={new Float32Array(sparklePoints.flatMap(p => p.toArray()))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          attach="material"
          color={0xffffff}
          size={0.06}      
          sizeAttenuation={true}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};

export default DNAHelix;