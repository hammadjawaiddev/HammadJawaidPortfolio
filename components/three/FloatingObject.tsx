"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function Knot() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={meshRef} scale={1.5}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshDistortMaterial
          color="#4F8CFF"
          emissive="#8B5CF6"
          emissiveIntensity={0.25}
          roughness={0.15}
          metalness={0.7}
          distort={0.25}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export function FloatingObject() {
  return (
    <div className="absolute inset-0 -z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.2} color="#4F8CFF" />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#8B5CF6" />
        <Suspense fallback={null}>
          <Knot />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
