import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, ContactShadows, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function OrbitalObject() {
  const group = useRef(null);
  const core = useRef(null);

  useFrame((state, delta) => {
    if (!group.current || !core.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.12, 3, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.12, 3, delta);
    core.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.28} floatIntensity={0.55}>
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1.18, 5]} />
          <MeshDistortMaterial color="#ed3444" roughness={0.2} metalness={0.68} distort={0.28} speed={1.8} />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2.45, 0.2, -0.3]}>
        <torusGeometry args={[1.72, 0.012, 12, 180]} />
        <meshStandardMaterial color="#f0d7ce" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh rotation={[0.8, -0.35, 0.9]}>
        <torusGeometry args={[2.02, 0.008, 10, 180]} />
        <meshStandardMaterial color="#e83c4b" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[1.68, 0.48, 0]} scale={0.09}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#fff1e8" />
      </mesh>
      <mesh position={[-1.42, -0.9, 0.2]} scale={0.055}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#ed3444" />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="scene3d-canvas" aria-label="مشهد ثلاثي الأبعاد متحرك لهوية Redro" role="img">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene3d-fallback" />}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff1e8" />
          <pointLight position={[-3, -2, 2]} intensity={22} color="#e83243" />
          <OrbitalObject />
          <ContactShadows position={[0, -2.05, 0]} opacity={0.35} scale={5} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}