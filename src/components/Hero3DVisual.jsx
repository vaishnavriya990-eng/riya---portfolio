import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCore() {
  const groupRef = useRef();
  const particlesRef = useRef();

  // Generate deterministic neural nodes on layered spherical shells
  const { nodes, edges, particlePositions } = useMemo(() => {
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const count = 34;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = i % 3 === 0 ? 1.55 : i % 2 === 0 ? 1.15 : 0.72;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * r,
          y * r,
          Math.sin(theta) * radiusAtY * r
        )
      );
    }

    const connections = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = pts[i].distanceTo(pts[j]);
        if (dist < 1.15) {
          connections.push([pts[i], pts[j]]);
        }
      }
    }

    const pCount = 120;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / pCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.0 + (i % 5) * 0.18;
      positions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = rad * Math.cos(phi);
    }

    return { nodes: pts, edges: connections, particlePositions: positions };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.15,
        0.04
      );
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.06;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.45}>
        <group ref={groupRef}>
          {/* Inner glowing AI core icosahedron wireframe */}
          <mesh>
            <icosahedronGeometry args={[0.68, 1]} />
            <meshStandardMaterial
              color="#22D3EE"
              emissive="#22D3EE"
              emissiveIntensity={0.45}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>

          {/* Outer geometric orbital ring */}
          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.82, 0.012, 12, 96]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} />
          </mesh>

          <mesh rotation={[-Math.PI / 4, 0.6, 0]}>
            <torusGeometry args={[2.02, 0.008, 12, 96]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.22} />
          </mesh>

          {/* Neural network nodes */}
          {nodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[idx % 4 === 0 ? 0.055 : 0.036, 12, 12]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#22D3EE' : '#38BDF8'}
                emissive={idx % 2 === 0 ? '#22D3EE' : '#38BDF8'}
                emissiveIntensity={1.2}
              />
            </mesh>
          ))}

          {/* Synaptic connections */}
          {edges.map((pair, idx) => (
            <Line
              key={idx}
              points={[pair[0], pair[1]]}
              color="#22D3EE"
              lineWidth={0.9}
              transparent
              opacity={0.28}
            />
          ))}
        </group>
      </Float>

      {/* Surrounding Ambient Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#38BDF8"
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function Hero3DVisual() {
  return (
    <div className="relative h-[320px] w-full sm:h-[390px] lg:h-[480px]">
      {/* Soft radial backdrop behind 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full bg-[#22D3EE]/15 blur-[75px] sm:h-80 sm:w-80"
      />
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#22D3EE" />
        <pointLight position={[-5, -4, -3]} intensity={0.8} color="#38BDF8" />
        <NeuralCore />
      </Canvas>
    </div>
  );
}
