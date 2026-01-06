import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const Globe = () => {
  const globeRef = useRef<THREE.Group>(null);
  const radius = 2.5;

  // Create latitude/longitude grid lines
  const gridLines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];

    // Latitude lines
    for (let lat = -60; lat <= 60; lat += 20) {
      const phi = (90 - lat) * (Math.PI / 180);
      const points: THREE.Vector3[] = [];
      for (let lng = 0; lng <= 360; lng += 5) {
        const theta = lng * (Math.PI / 180);
        points.push(
          new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          )
        );
      }
      lines.push(points);
    }

    // Longitude lines
    for (let lng = 0; lng < 360; lng += 30) {
      const theta = lng * (Math.PI / 180);
      const points: THREE.Vector3[] = [];
      for (let lat = -90; lat <= 90; lat += 5) {
        const phi = (90 - lat) * (Math.PI / 180);
        points.push(
          new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          )
        );
      }
      lines.push(points);
    }

    return lines;
  }, []);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.06;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Inner sphere */}
      <mesh>
        <sphereGeometry args={[radius - 0.02, 64, 64]} />
        <meshBasicMaterial color="#030712" transparent opacity={0.95} />
      </mesh>

      {/* Grid lines */}
      {gridLines.map((points, i) => (
        <Line key={i} points={points} color="#0ea5e9" lineWidth={0.8} transparent opacity={0.15} />
      ))}

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[radius + 0.1, 64, 64]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="scene-container">
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.2} />
        <Globe />
      </Canvas>
    </div>
  );
};

export default Scene3D;
