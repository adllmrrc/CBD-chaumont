import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { CbdPlant } from "./CbdPlant";

function SceneSet({ progress }) {
  const ring = useRef(null);
  const aura = useRef(null);

  useFrame((state, delta) => {
    if (ring.current) {
      ring.current.rotation.z += delta * 0.18;
      ring.current.rotation.x = THREE.MathUtils.damp(
        ring.current.rotation.x,
        0.9 + progress * 0.4,
        3,
        delta
      );
    }

    if (aura.current) {
      aura.current.rotation.y -= delta * 0.08;
      aura.current.material.opacity = THREE.MathUtils.damp(
        aura.current.material.opacity,
        0.08 + progress * 0.06,
        3,
        delta
      );
    }
  });

  return (
    <>
      <ambientLight intensity={1.35} />
      <directionalLight position={[5, 6, 4]} intensity={2.4} color="#ffe7ab" castShadow />
      <pointLight position={[-4, -2, 3]} intensity={24} color="#6bff8d" />
      <pointLight position={[3, 3, -3]} intensity={16} color="#ffb15c" />

      <mesh ref={aura} position={[0, 0.35, -2.8]} scale={5.8}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#89ff7d" transparent opacity={0.1} wireframe />
      </mesh>

      <mesh ref={ring} rotation={[1.05, 0.1, 0.12]} position={[0, 0.2, 0]}>
        <torusGeometry args={[2.85, 0.075, 24, 180]} />
        <meshBasicMaterial color="#dfb96a" transparent opacity={0.72} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.3, 0]} scale={1.7}>
        <ringGeometry args={[1.5, 2.6, 128]} />
        <meshBasicMaterial color="#84ff88" transparent opacity={0.09} side={THREE.DoubleSide} />
      </mesh>

      <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <CbdPlant progress={progress} />
      </Float>

      <Sparkles
        count={140}
        scale={[9, 9, 9]}
        size={3}
        speed={0.35}
        opacity={0.85}
        color="#d4ff9f"
      />

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.4}
        scale={8}
        blur={2.4}
        far={5}
        color="#020803"
      />
    </>
  );
}

export function ScrollScene({ progress }) {
  return (
    <Canvas
      camera={{ position: [0, 0.25, 8.1], fov: 32 }}
      dpr={[1, 1.7]}
      shadows
      gl={{ antialias: true, alpha: true }}
    >
      <SceneSet progress={progress} />
    </Canvas>
  );
}
