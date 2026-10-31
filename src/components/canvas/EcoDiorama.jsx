import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStage } from '../../context/StageContext';
import TreeOfInnovation from './TreeOfInnovation';

// ---------------------------------------------------------------------------
// Helper: Faceted Origami Wind Turbine
// Geometries & materials are memoized; rotation driven via useFrame ref.
// ---------------------------------------------------------------------------
function OrigamiTurbine({ position, scale = 1, speed = 2.0, offset = 0, isLampOn }) {
  const rotorRef = useRef();

  // Memoized Geometries
  const mastGeo = useMemo(() => new THREE.CylinderGeometry(0.035, 0.065, 1.8, 6), []);
  const nacelleGeo = useMemo(() => new THREE.BoxGeometry(0.16, 0.12, 0.24), []);
  const hubGeo = useMemo(() => new THREE.SphereGeometry(0.06, 8, 8), []);
  const bladeParchmentGeo = useMemo(() => new THREE.ConeGeometry(0.09, 0.9, 3), []);
  const bladeTerracottaGeo = useMemo(() => new THREE.ConeGeometry(0.04, 0.85, 3), []);

  // Memoized Materials
  const mastMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#9A3412',
    roughness: 0.88,
    metalness: 0.2,
    flatShading: true,
  }), []);

  const nacelleMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#27272A',
    roughness: 0.88,
    metalness: 0.15,
    flatShading: true,
  }), []);

  const hubMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#D97706',
    roughness: 0.88,
    metalness: 0.4,
    flatShading: true,
  }), []);

  const parchmentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#F4F1EA',
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const terracottaMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#C2410C',
    roughness: 0.88,
    metalness: 0.1,
    flatShading: true,
  }), []);

  // 12 FPS discrete stepped rotor rotation via ref — zero React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn || !rotorRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;
    rotorRef.current.rotation.z = steppedTime * speed + offset;
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Weathered copper mast */}
      <mesh
        position={[0, 0.9, 0]}
        geometry={mastGeo}
        material={mastMat}
        castShadow
        receiveShadow
      />

      {/* Nacelle housing */}
      <mesh
        position={[0, 1.8, 0]}
        geometry={nacelleGeo}
        material={nacelleMat}
        castShadow
        receiveShadow
      />

      {/* Rotor group rotating in 12 FPS stepped ticks */}
      <group
        ref={rotorRef}
        position={[0, 1.8, 0.13]}
        rotation={[0, 0, offset]}
      >
        {/* Hub cap rivet */}
        <mesh geometry={hubGeo} material={hubMat} />

        {/* 3 Folded paper origami blades */}
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh
                position={[0, 0.45, 0]}
                rotation={[0, 0.25, 0]}
                geometry={bladeParchmentGeo}
                material={parchmentMat}
                castShadow
              />
              <mesh
                position={[0.03, 0.45, 0.02]}
                rotation={[0, -0.3, 0]}
                geometry={bladeTerracottaGeo}
                material={terracottaMat}
                castShadow
              />
            </group>
          );
        })}
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helper: Toothed Clay/Iron Clockwork Gear
// Geometries & materials are memoized; rotation driven via useFrame ref.
// ---------------------------------------------------------------------------
function ClockworkGear({ position, radius, teeth, thickness = 0.1, color, speed, isLampOn }) {
  const gearRef = useRef();

  // Generate radial teeth boxes positions
  const teethBoxes = useMemo(() => {
    return Array.from({ length: teeth }).map((_, i) => {
      const angle = (i / teeth) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      return { x, z, angle };
    });
  }, [teeth, radius]);

  // Memoized Geometries
  const hubGeo = useMemo(() => new THREE.CylinderGeometry(radius * 0.92, radius * 0.92, thickness, teeth * 2), [radius, thickness, teeth]);
  const pinGeo = useMemo(() => new THREE.CylinderGeometry(radius * 0.25, radius * 0.25, thickness * 1.3, 8), [radius, thickness]);
  const toothGeo = useMemo(() => new THREE.BoxGeometry(radius * 0.16, thickness * 0.95, radius * 0.2), [radius, thickness]);

  // Memoized Materials
  const gearMat = useMemo(() => new THREE.MeshStandardMaterial({
    color,
    roughness: 0.88,
    metalness: 0.3,
    flatShading: true,
  }), [color]);

  const pinMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#D97706',
    roughness: 0.88,
    metalness: 0.6,
    flatShading: true,
  }), []);

  // 12 FPS discrete stepped rotation via ref — zero React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn || !gearRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;
    gearRef.current.rotation.y = steppedTime * speed;
  });

  return (
    <group ref={gearRef} position={position}>
      {/* Central Hub Disc */}
      <mesh geometry={hubGeo} material={gearMat} castShadow receiveShadow />

      {/* Center axle brass pin */}
      <mesh geometry={pinGeo} material={pinMat} />

      {/* Outer Teeth */}
      {teethBoxes.map((tooth, i) => (
        <mesh
          key={i}
          position={[tooth.x, 0, tooth.z]}
          rotation={[0, -tooth.angle, 0]}
          geometry={toothGeo}
          material={gearMat}
          castShadow
          receiveShadow
        />
      ))}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helper: Crooked Wrought-Iron Streetlamp
// ---------------------------------------------------------------------------
function CrookedLantern({ position, rotation = [0, 0, 0], isLampOn }) {
  // Memoized Geometries
  const poleGeo = useMemo(() => new THREE.CylinderGeometry(0.025, 0.045, 0.9, 6), []);
  const hookGeo = useMemo(() => new THREE.CylinderGeometry(0.02, 0.02, 0.25, 6), []);
  const cageGeo = useMemo(() => new THREE.CylinderGeometry(0.08, 0.05, 0.14, 6), []);
  const coreGeo = useMemo(() => new THREE.SphereGeometry(0.04, 8, 8), []);

  // Memoized Materials
  const ironMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#121316',
    roughness: 0.88,
    metalness: 0.3,
    flatShading: true,
  }), []);

  const cageMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#27272A',
    roughness: 0.88,
    metalness: 0.4,
    flatShading: true,
  }), []);

  const coreMatOn = useMemo(() => new THREE.MeshBasicMaterial({ color: '#EA580C' }), []);
  const coreMatOff = useMemo(() => new THREE.MeshBasicMaterial({ color: '#3D1C06' }), []);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.45, 0]} rotation={[0, 0, -0.1]} geometry={poleGeo} material={ironMat} castShadow />
      <mesh position={[0.1, 0.9, 0]} rotation={[0, 0, 1.2]} geometry={hookGeo} material={ironMat} castShadow />
      <mesh position={[0.2, 0.8, 0]} geometry={cageGeo} material={cageMat} castShadow />
      <mesh position={[0.2, 0.8, 0]} geometry={coreGeo} material={isLampOn ? coreMatOn : coreMatOff} />

      {isLampOn && (
        <pointLight
          position={[0.2, 0.8, 0]}
          color="#D97706"
          intensity={2.2}
          distance={3.2}
          decay={2}
        />
      )}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helper: Mechanical Solar Dish Flower
// Petals breathing driven via useFrame ref.
// ---------------------------------------------------------------------------
function SolarDishFlower({ position, scale = 1, isLampOn }) {
  const petalsRef = useRef([]);

  // Memoized Geometries
  const stemGeo = useMemo(() => new THREE.CylinderGeometry(0.015, 0.025, 0.6, 6), []);
  const centerGeo = useMemo(() => new THREE.CylinderGeometry(0.07, 0.07, 0.04, 6), []);
  const petalGeo = useMemo(() => new THREE.ConeGeometry(0.05, 0.16, 3), []);

  // Memoized Materials
  const stemMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#9A3412', roughness: 0.88, flatShading: true }), []);
  const centerMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#D97706', roughness: 0.88, metalness: 0.5, flatShading: true }), []);
  const petalOrangeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#EA580C', roughness: 0.88, metalness: 0.1, flatShading: true }), []);
  const petalWhiteMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F4F1EA', roughness: 0.88, metalness: 0.1, flatShading: true }), []);

  // 12 FPS discrete stepped petal breathing via ref — zero React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;
    const petalAngle = 0.35 + Math.sin(steppedTime * 1.5) * 0.08;

    petalsRef.current.forEach((mesh) => {
      if (mesh) mesh.rotation.x = petalAngle;
    });
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.3, 0]} rotation={[0.1, 0, 0.15]} geometry={stemGeo} material={stemMat} castShadow />

      <group position={[0.05, 0.6, 0.05]} rotation={[-0.3, 0.2, 0]}>
        <mesh geometry={centerGeo} material={centerMat} />

        {[0, 1, 2, 3, 4, 5].map((i) => {
          const rotZ = (i * Math.PI) / 3;
          return (
            <group key={i} rotation={[0, 0, rotZ]}>
              <mesh
                ref={(el) => (petalsRef.current[i] = el)}
                position={[0, 0.14, -0.02]}
                rotation={[0.35, 0, 0]}
                geometry={petalGeo}
                material={i % 2 === 0 ? petalOrangeMat : petalWhiteMat}
                castShadow
              />
            </group>
          );
        })}
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helper: 40 Atmospheric Spores drifting in 12 FPS steps inside the light cone
// Geometries & materials memoized; positions updated via useFrame ref.
// ---------------------------------------------------------------------------
function AtmosphericSpores({ count = 40, isLampOn }) {
  const sporesGroupRef = useRef();

  // Static particle initial data
  const particles = useMemo(() => {
    const colors = ['#EA580C', '#D97706', '#48A842'];
    return Array.from({ length: count }).map((_, i) => ({
      initX: Math.sin(i * 1.37) * 2.2,
      initY: Math.sin(i * 3.14) * 2.5 + 2.5,
      initZ: Math.cos(i * 1.91) * 2.2,
      speed: 0.25 + (i % 5) * 0.1,
      color: colors[i % colors.length],
      scale: 0.035 + (i % 3) * 0.02,
      phase: i * 0.5,
    }));
  }, [count]);

  // Memoized Octahedron Geometry
  const sporeGeo = useMemo(() => new THREE.OctahedronGeometry(1, 0), []);

  // Memoized Materials
  const sporeMats = useMemo(() => ({
    '#EA580C': new THREE.MeshStandardMaterial({ color: '#EA580C', emissive: '#EA580C', emissiveIntensity: 0.65, roughness: 0.88, flatShading: true }),
    '#D97706': new THREE.MeshStandardMaterial({ color: '#D97706', emissive: '#D97706', emissiveIntensity: 0.65, roughness: 0.88, flatShading: true }),
    '#48A842': new THREE.MeshStandardMaterial({ color: '#48A842', emissive: '#48A842', emissiveIntensity: 0.65, roughness: 0.88, flatShading: true }),
  }), []);

  // 12 FPS discrete upward drift via ref — zero React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn || !sporesGroupRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;

    sporesGroupRef.current.children.forEach((mesh, i) => {
      const p = particles[i];
      if (mesh && p) {
        mesh.position.y = ((p.initY + steppedTime * p.speed) % 5.5) + 0.2;
        mesh.position.x = p.initX + Math.sin(steppedTime * 0.8 + p.phase) * 0.12;
        mesh.position.z = p.initZ + Math.cos(steppedTime * 0.8 + p.phase) * 0.12;
      }
    });
  });

  if (!isLampOn) return null;

  return (
    <group ref={sporesGroupRef}>
      {particles.map((p, i) => (
        <mesh
          key={i}
          position={[p.initX, p.initY, p.initZ]}
          scale={[p.scale, p.scale, p.scale]}
          geometry={sporeGeo}
          material={sporeMats[p.color]}
        />
      ))}
    </group>
  );
}

// ---------------------------------------------------------------------------
// MAIN EcoDiorama Component
// ---------------------------------------------------------------------------
export default function EcoDiorama({ forceProcedural = false }) {
  const { isLampOn, activeSection } = useStage();
  const dioramaRef = useRef();
  const targetRotationY = useRef(0);

  // Memoized Base Geometries
  const baseBottomGeo = useMemo(() => new THREE.CylinderGeometry(4.2, 4.6, 0.5, 14), []);
  const baseMiddleGeo = useMemo(() => new THREE.CylinderGeometry(3.4, 3.85, 0.45, 12), []);
  const baseTopGeo = useMemo(() => new THREE.CylinderGeometry(2.5, 2.8, 0.4, 10), []);
  const mossCarpetGeo = useMemo(() => new THREE.CircleGeometry(1.9, 12), []);
  const stoneGeo = useMemo(() => new THREE.CylinderGeometry(1, 1.1, 1, 6), []);

  // Memoized Base Materials
  const stoneBedrockMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1E2024',
    roughness: 0.88,
    metalness: 0.15,
    flatShading: true,
  }), []);

  const slateMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#27272A',
    roughness: 0.88,
    metalness: 0.1,
    flatShading: true,
  }), []);

  const terraceMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#7C2D12',
    roughness: 0.88,
    metalness: 0.12,
    flatShading: true,
  }), []);

  const mossCarpetMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#48A842',
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const flagstoneMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#3F3F46',
    roughness: 0.88,
    metalness: 0.1,
    flatShading: true,
  }), []);

  const flagstones = useMemo(() => [
    { pos: [0.3, 0.4, 1.2], scale: [0.35, 0.05, 0.28], rot: 0.2 },
    { pos: [0.15, 0.39, 1.6], scale: [0.32, 0.05, 0.25], rot: -0.3 },
    { pos: [-0.05, 0.38, 2.0], scale: [0.3, 0.05, 0.26], rot: 0.1 },
    { pos: [-0.25, 0.35, 2.4], scale: [0.36, 0.05, 0.3], rot: -0.15 },
    { pos: [-0.5, 0.15, 2.8], scale: [0.38, 0.05, 0.32], rot: 0.25 },
  ], []);

  // Smooth lerp of diorama turntable to activeSection target angle
  useFrame((_, delta) => {
    if (dioramaRef.current) {
      const diff = targetRotationY.current - dioramaRef.current.rotation.y;
      dioramaRef.current.rotation.y += diff * Math.min(delta * 3.5, 0.15);
    }
  });

  // Waypoint section framing: turn diorama to highlight features
  React.useEffect(() => {
    switch (activeSection) {
      case 0:
        targetRotationY.current = 0;
        break;
      case 1:
        targetRotationY.current = Math.PI * 0.35;
        break;
      case 2:
        targetRotationY.current = -Math.PI * 0.42;
        break;
      case 3:
        targetRotationY.current = Math.PI * 0.85;
        break;
      case 4:
        targetRotationY.current = Math.PI * 1.5;
        break;
      default:
        targetRotationY.current = 0;
    }
  }, [activeSection]);

  return (
    <group ref={dioramaRef} position={[0, 0, 0]}>
      {/* 1. Centerpiece: Tree of Innovation */}
      <TreeOfInnovation isLampOn={isLampOn} forceProcedural={forceProcedural} />

      {/* 2. Terraced Clay Island Base */}
      <group position={[0, -0.4, 0]}>
        <mesh position={[0, -0.5, 0]} geometry={baseBottomGeo} material={stoneBedrockMat} receiveShadow />
        <mesh position={[-0.1, -0.15, 0.1]} rotation={[0, 0.35, 0]} geometry={baseMiddleGeo} material={slateMat} receiveShadow />
        <mesh position={[0.05, 0.18, -0.05]} rotation={[0, -0.2, 0]} geometry={baseTopGeo} material={terraceMat} receiveShadow />
        <mesh position={[0.05, 0.39, -0.05]} rotation={[-Math.PI / 2, 0, 0]} geometry={mossCarpetGeo} material={mossCarpetMat} receiveShadow />

        {flagstones.map((stone, i) => (
          <mesh
            key={i}
            position={stone.pos}
            rotation={[0, stone.rot, 0]}
            scale={stone.scale}
            geometry={stoneGeo}
            material={flagstoneMat}
            receiveShadow
          />
        ))}
      </group>

      {/* 3. Origami Wind Turbines (x3 on Left Ridge) */}
      <group position={[-0.1, -0.2, 0]}>
        <OrigamiTurbine position={[-2.3, 0.4, 0.6]} scale={0.95} speed={2.6} offset={0} isLampOn={isLampOn} />
        <OrigamiTurbine position={[-2.7, 0.55, -0.4]} scale={0.8} speed={2.2} offset={1.2} isLampOn={isLampOn} />
        <OrigamiTurbine position={[-2.0, 0.7, -1.1]} scale={0.7} speed={2.9} offset={2.4} isLampOn={isLampOn} />
      </group>

      {/* 4. Clockwork Hydro Gears (Interlocking on Right Cliffside) */}
      <group position={[2.1, 0.1, 0]}>
        <ClockworkGear position={[0, 0.2, 0.2]} radius={0.62} teeth={12} thickness={0.12} color="#1E2024" speed={1.5} isLampOn={isLampOn} />
        <ClockworkGear position={[0.2, 0.65, -0.38]} radius={0.42} teeth={8} thickness={0.12} color="#D97706" speed={-(1.5 * 12) / 8} isLampOn={isLampOn} />
        <ClockworkGear position={[-0.15, 0.5, 0.7]} radius={0.28} teeth={6} thickness={0.1} color="#C2410C" speed={3.2} isLampOn={isLampOn} />
      </group>

      {/* 5. Solar Dish Flowers & Crooked Lanterns */}
      <group position={[0, -0.2, 0]}>
        <CrookedLantern position={[-0.8, 0.2, 1.5]} rotation={[0, 0.4, 0]} isLampOn={isLampOn} />
        <CrookedLantern position={[0.7, 0.18, 1.4]} rotation={[0, -0.5, 0]} isLampOn={isLampOn} />

        <SolarDishFlower position={[-1.3, 0.22, 1.0]} scale={0.9} isLampOn={isLampOn} />
        <SolarDishFlower position={[1.5, 0.15, -0.5]} scale={0.85} isLampOn={isLampOn} />
        <SolarDishFlower position={[0.9, 0.28, 1.8]} scale={0.75} isLampOn={isLampOn} />
      </group>

      {/* 6. Atmospheric Spores drifting upward in 12 FPS steps */}
      <AtmosphericSpores count={40} isLampOn={isLampOn} />
    </group>
  );
}
