"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/components/MotionProvider";

function RacingLine({ reduced }: { reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-3.4, -1.2, 0),
      new THREE.Vector3(-1.8, 0.6, -0.8),
      new THREE.Vector3(-0.2, -0.6, 0.6),
      new THREE.Vector3(1.4, 0.9, -0.5),
      new THREE.Vector3(2.8, -0.2, 0.4),
      new THREE.Vector3(3.6, 1.1, 0),
    ];
    return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.6);
  }, []);

  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 160, 0.05, 16, false), [curve]);
  const nodes = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i <= 6; i++) arr.push(curve.getPointAt(i / 6));
    return arr;
  }, [curve]);

  useFrame((state) => {
    if (reduced || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.18) * 0.35;
    groupRef.current.rotation.x = Math.cos(t * 0.14) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color="#c8442a" roughness={0.25} metalness={0.6} emissive="#7a1e10" emissiveIntensity={0.25} />
      </mesh>
      {nodes.map((p, i) => (
        <Float key={i} speed={reduced ? 0 : 2} rotationIntensity={0} floatIntensity={reduced ? 0 : 0.5}>
          <mesh position={p}>
            <icosahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#14140f" : "#c8442a"} roughness={0.2} metalness={0.7} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Particles({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8a887e" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function HeroScene() {
  const { reduced } = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      frameloop={reduced ? "demand" : "always"}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#c8442a" />
      <directionalLight position={[0, 3, 6]} intensity={0.5} color="#ffffff" />
      <RacingLine reduced={reduced} />
      <Particles reduced={reduced} />
    </Canvas>
  );
}
