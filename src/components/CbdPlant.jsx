import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function buildLeafletGeometry(width, height, depth) {
  const steps = 28;
  const points = [];

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const envelope = Math.pow(Math.sin(t * Math.PI), 0.84);
    const serration = 0.8 + 0.22 * Math.sin(t * Math.PI * 10.5);
    const x = width * envelope * serration;
    const y = t * height;
    points.push(new THREE.Vector2(x, y));
  }

  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  points.forEach((point) => shape.lineTo(point.x, point.y));

  for (let index = points.length - 1; index >= 0; index -= 1) {
    const point = points[index];
    shape.lineTo(-point.x, point.y);
  }

  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.03,
  });

  geometry.translate(0, -0.15, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function Leaflet({ config, index, progress }) {
  const group = useRef(null);
  const geometry = useMemo(
    () => buildLeafletGeometry(config.width, config.height, config.depth),
    [config.depth, config.height, config.width]
  );

  useFrame((state, delta) => {
    if (!group.current) {
      return;
    }

    const sway = Math.sin(state.clock.elapsedTime * 1.1 + index * 0.75) * 0.035;
    const targetZ = config.baseZ + sway + progress * config.progressWeight;
    const targetY = config.baseY + Math.sin(state.clock.elapsedTime * 0.7 + index) * 0.03;

    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      targetZ,
      4,
      delta
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      4,
      delta
    );
  });

  return (
    <group
      ref={group}
      position={config.position}
      rotation={[config.baseX, config.baseY, config.baseZ]}
      scale={config.scale}
    >
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={config.color}
          roughness={0.54}
          metalness={0.05}
          clearcoat={0.35}
          sheen={1}
          sheenColor="#9cff96"
        />
      </mesh>
      <mesh position={[0, config.height * 0.45, 0.03]}>
        <cylinderGeometry args={[0.022, 0.034, config.height * 0.92, 12]} />
        <meshStandardMaterial color="#d1f595" emissive="#6cdb62" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function BudCluster() {
  const buds = useMemo(
    () => [
      { position: [0.05, 1.85, 0.06], scale: 0.46 },
      { position: [-0.18, 1.42, -0.12], scale: 0.32 },
      { position: [0.18, 1.1, 0.08], scale: 0.28 },
      { position: [0, 0.7, -0.1], scale: 0.22 },
      { position: [-0.25, 1.65, 0.06], scale: 0.22 },
      { position: [0.23, 1.55, -0.02], scale: 0.18 },
    ],
    []
  );

  return (
    <group>
      {buds.map((bud, index) => (
        <mesh key={index} position={bud.position} scale={bud.scale} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#c2b070" : "#7dd26d"}
            roughness={0.92}
            metalness={0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

export function CbdPlant({ progress = 0 }) {
  const rig = useRef(null);

  const leafConfigs = useMemo(
    () => [
      {
        width: 0.7,
        height: 3.4,
        depth: 0.12,
        position: [0, -0.15, 0],
        scale: [1, 1, 1],
        baseX: 0.08,
        baseY: 0,
        baseZ: 0,
        progressWeight: 0.18,
        color: "#67cb6c",
      },
      {
        width: 0.62,
        height: 2.9,
        depth: 0.12,
        position: [0.1, -0.2, -0.1],
        scale: [0.98, 0.98, 0.98],
        baseX: 0.14,
        baseY: -0.1,
        baseZ: 0.55,
        progressWeight: 0.14,
        color: "#57b75e",
      },
      {
        width: 0.62,
        height: 2.9,
        depth: 0.12,
        position: [-0.1, -0.2, 0.1],
        scale: [0.98, 0.98, 0.98],
        baseX: 0.14,
        baseY: 0.1,
        baseZ: -0.55,
        progressWeight: -0.14,
        color: "#57b75e",
      },
      {
        width: 0.52,
        height: 2.3,
        depth: 0.11,
        position: [0.12, -0.2, -0.2],
        scale: [0.92, 0.92, 0.92],
        baseX: 0.2,
        baseY: -0.22,
        baseZ: 0.95,
        progressWeight: 0.12,
        color: "#4da453",
      },
      {
        width: 0.52,
        height: 2.3,
        depth: 0.11,
        position: [-0.12, -0.2, 0.2],
        scale: [0.92, 0.92, 0.92],
        baseX: 0.2,
        baseY: 0.22,
        baseZ: -0.95,
        progressWeight: -0.12,
        color: "#4da453",
      },
      {
        width: 0.44,
        height: 1.95,
        depth: 0.1,
        position: [0.18, -0.18, -0.32],
        scale: [0.8, 0.8, 0.8],
        baseX: 0.26,
        baseY: -0.35,
        baseZ: 1.25,
        progressWeight: 0.08,
        color: "#3f8e49",
      },
      {
        width: 0.44,
        height: 1.95,
        depth: 0.1,
        position: [-0.18, -0.18, 0.32],
        scale: [0.8, 0.8, 0.8],
        baseX: 0.26,
        baseY: 0.35,
        baseZ: -1.25,
        progressWeight: -0.08,
        color: "#3f8e49",
      },
    ],
    []
  );

  useFrame((state, delta) => {
    if (!rig.current) {
      return;
    }

    const idleSpin = state.clock.elapsedTime * 0.12;
    const targetY = idleSpin + progress * Math.PI * 2.1 + state.pointer.x * 0.35;
    const targetX = -0.2 + progress * 0.72 + state.pointer.y * 0.18;
    const targetZ = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    const targetScale = 1 + progress * 0.16;

    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, targetY, 3.2, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX, 3.2, delta);
    rig.current.rotation.z = THREE.MathUtils.damp(rig.current.rotation.z, targetZ, 3.2, delta);
    rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, 0.25 - progress * 0.7, 3, delta);
    rig.current.scale.setScalar(
      THREE.MathUtils.damp(rig.current.scale.x, targetScale, 3, delta)
    );
  });

  return (
    <group ref={rig}>
      <mesh castShadow receiveShadow position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 4.6, 20]} />
        <meshPhysicalMaterial color="#78d06d" roughness={0.7} clearcoat={0.18} />
      </mesh>

      {leafConfigs.map((config, index) => (
        <Leaflet key={index} config={config} index={index} progress={progress} />
      ))}

      <BudCluster />
    </group>
  );
}
