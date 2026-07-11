"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * NeuralMesh — a rotating wireframe point-cloud sphere with pulsing
 * connective lines, evoking facial-landmark detection / neural nets.
 * This is the portfolio's signature visual, tied directly to Subhan's
 * flagship facial-recognition + deep-learning work.
 */

function NodeCloud() {
  const groupRef = useRef();
  const materialRef = useRef();

  // Generate points distributed on a sphere (fibonacci sphere for even spacing)
  const { positions, count } = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    const radius = 2.4;
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      positions[i * 3] = x * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z * radius;
    }
    return { positions, count };
  }, []);

  // Build connective lines between nearby nodes (facial-mesh look)
  const linePositions = useMemo(() => {
    const lines = [];
    const threshold = 1.05;
    for (let i = 0; i < count; i++) {
      const ax = positions[i * 3];
      const ay = positions[i * 3 + 1];
      const az = positions[i * 3 + 2];
      for (let j = i + 1; j < count; j++) {
        const bx = positions[j * 3];
        const by = positions[j * 3 + 1];
        const bz = positions[j * 3 + 2];
        const d = Math.sqrt((ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2);
        if (d < threshold) {
          lines.push(ax, ay, az, bx, by, bz);
        }
      }
    }
    return new Float32Array(lines);
  }, [positions, count]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.15;
    }
    if (materialRef.current) {
      materialRef.current.opacity =
        0.25 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#22d3ee" size={0.045} sizeAttenuation transparent opacity={0.95} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial ref={materialRef} color="#7c3aed" transparent opacity={0.25} />
      </lineSegments>
    </group>
  );
}

export default function NeuralMesh({ className = "" }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <NodeCloud />
      </Canvas>
    </div>
  );
}