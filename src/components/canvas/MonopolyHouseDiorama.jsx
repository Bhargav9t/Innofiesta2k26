import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStage } from '../../context/StageContext';
import TreeOfInnovation from './TreeOfInnovation';
import SafeGLBModel, { MODEL_PATHS } from './ModelRegistry';

// ---------------------------------------------------------------------------
// 1. ORIGAMI WIND TURBINE COMPONENT (Memoized 12 FPS stop-motion)
// ---------------------------------------------------------------------------
function OrigamiTurbine({ position, scale = 1, speed = 2.0, offset = 0, isLampOn }) {
  const rotorRef = useRef();

  const mastGeo = useMemo(() => new THREE.CylinderGeometry(0.03, 0.055, 1.6, 6), []);
  const nacelleGeo = useMemo(() => new THREE.BoxGeometry(0.14, 0.1, 0.22), []);
  const hubGeo = useMemo(() => new THREE.SphereGeometry(0.05, 8, 8), []);
  const bladeParchmentGeo = useMemo(() => new THREE.ConeGeometry(0.08, 0.8, 3), []);
  const bladeTerracottaGeo = useMemo(() => new THREE.ConeGeometry(0.035, 0.75, 3), []);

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

  useFrame(({ clock }) => {
    if (!isLampOn || !rotorRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;
    rotorRef.current.rotation.z = steppedTime * speed + offset;
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.8, 0]} geometry={mastGeo} material={mastMat} castShadow receiveShadow />
      <mesh position={[0, 1.6, 0]} geometry={nacelleGeo} material={nacelleMat} castShadow receiveShadow />
      <group ref={rotorRef} position={[0, 1.6, 0.12]} rotation={[0, 0, offset]}>
        <mesh geometry={hubGeo} material={hubMat} />
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh
                position={[0, 0.4, 0]}
                rotation={[0, 0.25, 0]}
                geometry={bladeParchmentGeo}
                material={parchmentMat}
                castShadow
              />
              <mesh
                position={[0.02, 0.38, 0.02]}
                rotation={[0, 0.35, -0.05]}
                geometry={bladeTerracottaGeo}
                material={terracottaMat}
              />
            </group>
          );
        })}
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// 2. MONOPOLY BOARD PERIMETER TILES & HOPPING TOKEN
// ---------------------------------------------------------------------------
function PerimeterMonopolyBoard({ isLampOn }) {
  const tokenRef = useRef();

  // Perimeter Tile Definitions (Coordinates along the square perimeter 7.8 x 7.8)
  const tilePoints = useMemo(() => {
    const pts = [];
    const span = 3.6;
    const steps = 5;

    // Bottom edge (South): -span to +span along X at Z = span
    for (let i = 0; i <= steps; i++) {
      const x = -span + (i * 2 * span) / steps;
      pts.push({
        pos: [x, 0.16, span],
        rot: [0, 0, 0],
        type: i === 0 ? 'GO' : i === steps ? 'COLLAB' : i % 2 === 0 ? 'DESIGN' : 'TECH',
        isCorner: i === 0 || i === steps,
      });
    }
    // Right edge (East): span to -span along Z at X = span
    for (let i = 1; i <= steps; i++) {
      const z = span - (i * 2 * span) / steps;
      pts.push({
        pos: [span, 0.16, z],
        rot: [0, -Math.PI / 2, 0],
        type: i === steps ? 'SURPRISE' : i % 2 === 0 ? 'PROTOTYPE' : 'TEST',
        isCorner: i === steps,
      });
    }
    // Top edge (North): span to -span along X at Z = -span
    for (let i = 1; i <= steps; i++) {
      const x = span - (i * 2 * span) / steps;
      pts.push({
        pos: [x, 0.16, -span],
        rot: [0, Math.PI, 0],
        type: i === steps ? 'MENTOR' : i % 2 === 0 ? 'COMMUNITY' : 'DESIGN',
        isCorner: i === steps,
      });
    }
    // Left edge (West): -span to span along Z at X = -span
    for (let i = 1; i < steps; i++) {
      const z = -span + (i * 2 * span) / steps;
      pts.push({
        pos: [-span, 0.16, z],
        rot: [0, Math.PI / 2, 0],
        type: i % 2 === 0 ? 'TECH' : 'PROTOTYPE',
        isCorner: false,
      });
    }
    return pts;
  }, []);

  // Memoized Board Geometries
  const boardSlabGeo = useMemo(() => new THREE.BoxGeometry(9.6, 0.3, 9.6), []);
  const rimTrimGeo = useMemo(() => new THREE.BoxGeometry(9.8, 0.08, 9.8), []);
  const innerCarpetGeo = useMemo(() => new THREE.BoxGeometry(6.2, 0.02, 6.2), []);
  const standardTileGeo = useMemo(() => new THREE.BoxGeometry(1.1, 0.05, 1.2), []);
  const cornerTileGeo = useMemo(() => new THREE.BoxGeometry(1.4, 0.07, 1.4), []);
  const tilePlaqueGeo = useMemo(() => new THREE.BoxGeometry(0.95, 0.02, 0.4), []);

  // Dice Geometries
  const diceGeo = useMemo(() => new THREE.BoxGeometry(0.38, 0.38, 0.38), []);
  const pipGeo = useMemo(() => new THREE.SphereGeometry(0.04, 6, 6), []);

  // Player Token (Interlocking Brass Gear)
  const gearCoreGeo = useMemo(() => new THREE.CylinderGeometry(0.24, 0.24, 0.1, 12), []);
  const gearTeethGeo = useMemo(() => new THREE.BoxGeometry(0.56, 0.08, 0.14), []);

  // Memoized Materials
  const slateMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1A1B1E',
    roughness: 0.9,
    metalness: 0.1,
    flatShading: true,
  }), []);

  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#121316',
    roughness: 0.85,
    metalness: 0.2,
    flatShading: true,
  }), []);

  const carpetMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#17181C',
    roughness: 0.95,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const parchmentTileMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#E8E3D7',
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const cornerGoMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#C2410C',
    roughness: 0.82,
    metalness: 0.15,
    flatShading: true,
  }), []);

  const cornerCollabMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#48A842',
    roughness: 0.82,
    metalness: 0.15,
    flatShading: true,
  }), []);

  const cornerSurpriseMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#DC2626',
    roughness: 0.82,
    metalness: 0.15,
    flatShading: true,
  }), []);

  const cornerMentorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#D97706',
    roughness: 0.82,
    metalness: 0.2,
    flatShading: true,
  }), []);

  const terracottaAccentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#C2410C',
    roughness: 0.85,
    flatShading: true,
  }), []);

  const orangeAccentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#EA580C',
    roughness: 0.85,
    flatShading: true,
  }), []);

  const mossAccentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#48A842',
    roughness: 0.85,
    flatShading: true,
  }), []);

  const goldAccentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#D97706',
    roughness: 0.85,
    flatShading: true,
  }), []);

  const diceMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#F4F1EA',
    roughness: 0.85,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const pipMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#C2410C',
    roughness: 0.9,
    flatShading: true,
  }), []);

  const brassTokenMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#E5A93B',
    roughness: 0.5,
    metalness: 0.8,
    flatShading: true,
  }), []);

  // 12 FPS Hopping Token Movement along Perimeter Waypoints
  useFrame(({ clock }) => {
    if (!tokenRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;

    if (!isLampOn) {
      // Idle on GO tile
      tokenRef.current.position.set(tilePoints[0].pos[0], 0.25, tilePoints[0].pos[2]);
      return;
    }

    // Advance 1 tile every 1.25 seconds with 12 FPS quantized hop arc
    const hopSpeed = 0.8;
    const progress = steppedTime * hopSpeed;
    const totalTiles = tilePoints.length;
    const currentIndex = Math.floor(progress) % totalTiles;
    const nextIndex = (currentIndex + 1) % totalTiles;
    const subProgress = progress % 1; // 0 to 1

    const currentP = tilePoints[currentIndex].pos;
    const nextP = tilePoints[nextIndex].pos;

    // Linear stepped interpolation across X/Z
    const px = currentP[0] + (nextP[0] - currentP[0]) * subProgress;
    const pz = currentP[2] + (nextP[2] - currentP[2]) * subProgress;

    // Vertical parabolic hop arc (stepped quantized)
    const hopHeight = Math.sin(subProgress * Math.PI) * 0.45;
    const py = 0.25 + hopHeight;

    tokenRef.current.position.set(px, py, pz);
    tokenRef.current.rotation.y = steppedTime * 1.5;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Main Slate Tabletop Base */}
      <mesh
        position={[0, 0, 0]}
        geometry={boardSlabGeo}
        material={slateMat}
        receiveShadow
        castShadow
      />

      {/* 2. Raised Outer Border Rim */}
      <mesh
        position={[0, 0.16, 0]}
        geometry={rimTrimGeo}
        material={rimMat}
        receiveShadow
      />

      {/* 3. Recessed Inner Board Courtyard */}
      <mesh
        position={[0, 0.155, 0]}
        geometry={innerCarpetGeo}
        material={carpetMat}
        receiveShadow
      />

      {/* 4. Perimeter Monopoly Stage Tiles */}
      {tilePoints.map((tile, i) => {
        const mat =
          tile.type === 'GO'
            ? cornerGoMat
            : tile.type === 'COLLAB'
            ? cornerCollabMat
            : tile.type === 'SURPRISE'
            ? cornerSurpriseMat
            : tile.type === 'MENTOR'
            ? cornerMentorMat
            : parchmentTileMat;

        const accentMat =
          tile.type === 'TECH'
            ? goldAccentMat
            : tile.type === 'PROTOTYPE'
            ? orangeAccentMat
            : tile.type === 'TEST'
            ? mossAccentMat
            : terracottaAccentMat;

        return (
          <group key={i} position={tile.pos} rotation={tile.rot}>
            {/* Tile Surface */}
            <mesh
              geometry={tile.isCorner ? cornerTileGeo : standardTileGeo}
              material={mat}
              receiveShadow
              castShadow
            />

            {/* Inset Color Header Strip */}
            {!tile.isCorner && (
              <mesh
                position={[0, 0.03, -0.35]}
                geometry={tilePlaqueGeo}
                material={accentMat}
                receiveShadow
              />
            )}

            {/* Corner Decorative Stud */}
            {tile.isCorner && (
              <mesh position={[0, 0.04, 0]}>
                <boxGeometry args={[0.7, 0.02, 0.7]} />
                <meshStandardMaterial
                  color="#1E2024"
                  roughness={0.9}
                  flatShading
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* 5. Two 3D Low-Poly Clay Dice */}
      <group position={[2.4, 0.35, 2.2]} rotation={[0.2, 0.5, 0.1]}>
        <mesh geometry={diceGeo} material={diceMat} castShadow receiveShadow />
        {/* Pips */}
        <mesh position={[0, 0.2, 0]} geometry={pipGeo} material={pipMat} />
        <mesh position={[0.2, 0, 0.08]} geometry={pipGeo} material={pipMat} />
        <mesh position={[0.2, 0, -0.08]} geometry={pipGeo} material={pipMat} />
      </group>

      <group position={[2.8, 0.35, 1.7]} rotation={[-0.1, -0.8, 0.2]}>
        <mesh geometry={diceGeo} material={diceMat} castShadow receiveShadow />
        {/* Pips */}
        <mesh position={[0, 0.2, 0.08]} geometry={pipGeo} material={pipMat} />
        <mesh position={[0, 0.2, -0.08]} geometry={pipGeo} material={pipMat} />
        <mesh position={[0, 0, 0.2]} geometry={pipGeo} material={pipMat} />
      </group>

      {/* 6. Hopping Player Token (Brass Gear) */}
      <group ref={tokenRef} position={[tilePoints[0].pos[0], 0.25, tilePoints[0].pos[2]]}>
        <mesh geometry={gearCoreGeo} material={brassTokenMat} castShadow />
        <mesh geometry={gearTeethGeo} material={brassTokenMat} castShadow />
        <mesh
          geometry={gearTeethGeo}
          material={brassTokenMat}
          rotation={[0, Math.PI / 3, 0]}
          castShadow
        />
        <mesh
          geometry={gearTeethGeo}
          material={brassTokenMat}
          rotation={[0, (2 * Math.PI) / 3, 0]}
          castShadow
        />
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// 3. CENTERPIECE CUTAWAY MINIATURE ENGINEERING HOUSE
// Coraline Stop-Motion Aesthetic: Crooked timber, cutaway front view, 3 themed rooms
// ---------------------------------------------------------------------------
function CutawayMiniatureHouse({ isLampOn }) {
  const clockworkRef = useRef();
  const warningBeaconRef = useRef();
  const floatingPapersRef = useRef();

  // Memoized House Geometries
  const mainFloorGeo = useMemo(() => new THREE.BoxGeometry(3.6, 0.15, 2.8), []);
  const cutawayBackWallGeo = useMemo(() => new THREE.BoxGeometry(3.6, 3.4, 0.18), []);
  const leftWallCutawayGeo = useMemo(() => new THREE.BoxGeometry(0.18, 3.4, 2.8), []);
  const dividerCeilingGeo = useMemo(() => new THREE.BoxGeometry(3.6, 0.12, 2.8), []);

  // Roof & Gable
  const roofSlabLeftGeo = useMemo(() => new THREE.BoxGeometry(2.4, 0.1, 3.1), []);
  const roofSlabRightGeo = useMemo(() => new THREE.BoxGeometry(2.4, 0.1, 3.1), []);
  const crookedChimneyGeo = useMemo(() => new THREE.BoxGeometry(0.42, 1.2, 0.42), []);

  // Room 1: Drafting Table & Resource Crates
  const draftingTableGeo = useMemo(() => new THREE.BoxGeometry(1.2, 0.08, 0.7), []);
  const draftingLegGeo = useMemo(() => new THREE.CylinderGeometry(0.025, 0.035, 0.65, 4), []);
  const scrollPaperGeo = useMemo(() => new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8), []);
  const crateLargeGeo = useMemo(() => new THREE.BoxGeometry(0.55, 0.55, 0.55), []);
  const crateSmallGeo = useMemo(() => new THREE.BoxGeometry(0.4, 0.4, 0.4), []);

  // Room 2: Debate Podium & Floating Papers
  const podiumColumnGeo = useMemo(() => new THREE.BoxGeometry(0.35, 0.85, 0.35), []);
  const podiumTopGeo = useMemo(() => new THREE.BoxGeometry(0.65, 0.08, 0.5), []);
  const speechPageGeo = useMemo(() => new THREE.BoxGeometry(0.28, 0.01, 0.38), []);

  // Room 3: Basement SimCrash Controls & Gears
  const basementFoundationGeo = useMemo(() => new THREE.BoxGeometry(3.6, 0.8, 2.8), []);
  const consoleDeskGeo = useMemo(() => new THREE.BoxGeometry(1.4, 0.45, 0.6), []);
  const gearLgGeo = useMemo(() => new THREE.CylinderGeometry(0.35, 0.35, 0.06, 8), []);
  const gearSmGeo = useMemo(() => new THREE.CylinderGeometry(0.22, 0.22, 0.06, 8), []);
  const beaconGeo = useMemo(() => new THREE.CylinderGeometry(0.08, 0.1, 0.16, 6), []);

  // Memoized Materials
  const timberMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#26221E',
    roughness: 0.92,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const stoneFoundationMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#161719',
    roughness: 0.95,
    metalness: 0.1,
    flatShading: true,
  }), []);

  const terracottaRoofMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#B9380A',
    roughness: 0.85,
    metalness: 0.1,
    flatShading: true,
  }), []);

  const parchmentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#F4F1EA',
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const woodCraftMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#5C381E',
    roughness: 0.9,
    metalness: 0.05,
    flatShading: true,
  }), []);

  const amberLanternMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#EA580C',
    emissive: '#EA580C',
    emissiveIntensity: isLampOn ? 1.8 : 0.2,
    roughness: 0.4,
    flatShading: true,
  }), [isLampOn]);

  const gearMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#7C4A1E',
    roughness: 0.75,
    metalness: 0.4,
    flatShading: true,
  }), []);

  const beaconActiveMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#EF4444',
    emissive: '#EF4444',
    emissiveIntensity: isLampOn ? 2.2 : 0.1,
    roughness: 0.3,
    flatShading: true,
  }), [isLampOn]);

  const consoleScreenMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#064E3B',
    emissive: '#10B981',
    emissiveIntensity: isLampOn ? 0.9 : 0.05,
    roughness: 0.6,
    flatShading: true,
  }), [isLampOn]);

  // 12 FPS Discrete Loop for Clockwork & Beacons
  useFrame(({ clock }) => {
    if (!isLampOn) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;

    // Clockwork gear rotation
    if (clockworkRef.current) {
      clockworkRef.current.children[0].rotation.y = steppedTime * 1.8;
      clockworkRef.current.children[1].rotation.y = -steppedTime * 2.8;
    }

    // Warning beacon pulse
    if (warningBeaconRef.current) {
      const pulse = Math.sin(steppedTime * 6) > 0 ? 2.5 : 0.4;
      warningBeaconRef.current.children[0].material.emissiveIntensity = pulse;
    }

    // Fluttering speech pages in Attic
    if (floatingPapersRef.current) {
      floatingPapersRef.current.children.forEach((page, idx) => {
        page.rotation.y = Math.sin(steppedTime * 2 + idx) * 0.2;
        page.rotation.z = Math.cos(steppedTime * 3 + idx) * 0.15;
      });
    }
  });

  return (
    // Slightly crooked Coraline stop-motion orientation
    <group position={[0.2, 0.4, -0.3]} rotation={[0.02, -0.04, 0.015]}>
      {/* ------------------------------------------------------------- */}
      {/* A. CUTAWAY WALLS & ARCHITECTURE (GLB with Procedural Fallback) */}
      {/* ------------------------------------------------------------- */}
      <SafeGLBModel
        url={MODEL_PATHS.coraline_house}
        position={[0, -0.4, 0]}
        scale={[1.85, 1.85, 1.85]}
        fallback={
          <>
            {/* Subterranean Stone Foundation Base */}
            <mesh
              position={[0, -0.4, 0]}
              geometry={basementFoundationGeo}
              material={stoneFoundationMat}
              castShadow
              receiveShadow
            />

            {/* Ground Floor Timber Deck */}
            <mesh
              position={[0, 0.05, 0]}
              geometry={mainFloorGeo}
              material={timberMat}
              castShadow
              receiveShadow
            />

            {/* Middle Floor Divider Ceiling */}
            <mesh
              position={[0, 1.8, 0]}
              geometry={dividerCeilingGeo}
              material={timberMat}
              castShadow
              receiveShadow
            />

            {/* Solid Back Wall (weathered dark timber) */}
            <mesh
              position={[0, 1.7, -1.35]}
              geometry={cutawayBackWallGeo}
              material={timberMat}
              castShadow
              receiveShadow
            />

            {/* Solid Left Wall (weathered dark timber) */}
            <mesh
              position={[-1.72, 1.7, 0]}
              geometry={leftWallCutawayGeo}
              material={timberMat}
              castShadow
              receiveShadow
            />

            {/* Cutaway Right Wall Partial Frame (leaves front & right open to camera) */}
            <mesh
              position={[1.72, 1.7, -0.8]}
              geometry={new THREE.BoxGeometry(0.18, 3.4, 1.2)}
              material={timberMat}
              castShadow
            />

            {/* Terracotta Gabled Roof (Crooked Gable) */}
            <group position={[0, 3.5, 0]}>
              {/* Left Roof Slab */}
              <mesh
                position={[-1.15, 0.45, 0]}
                rotation={[0, 0, 0.48]}
                geometry={roofSlabLeftGeo}
                material={terracottaRoofMat}
                castShadow
                receiveShadow
              />
              {/* Right Roof Slab */}
              <mesh
                position={[1.15, 0.45, 0]}
                rotation={[0, 0, -0.48]}
                geometry={roofSlabRightGeo}
                material={terracottaRoofMat}
                castShadow
                receiveShadow
              />
              {/* Crooked Chimney */}
              <mesh
                position={[0.9, 0.8, -0.5]}
                rotation={[0.08, 0, 0.12]}
                geometry={crookedChimneyGeo}
                material={stoneFoundationMat}
                castShadow
              />
            </group>
          </>
        }
      />

      {/* ------------------------------------------------------------- */}
      {/* B. ROOM 1: GROUND FLOOR — THE MONOPOLY RESOURCE VAULT          */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 0.12, 0]}>
        <SafeGLBModel
          url={MODEL_PATHS.room1}
          position={[0, 0, 0]}
          scale={[1.35, 1.35, 1.35]}
          fallback={
            <>
              {/* Drafting Table with Blueprint */}
              <group position={[-0.7, 0, 0.2]} rotation={[0, 0.15, 0]}>
                <mesh
                  position={[0, 0.65, 0]}
                  geometry={draftingTableGeo}
                  material={woodCraftMat}
                  castShadow
                />
                {/* Table Legs */}
                <mesh position={[-0.5, 0.32, -0.25]} geometry={draftingLegGeo} material={timberMat} />
                <mesh position={[0.5, 0.32, -0.25]} geometry={draftingLegGeo} material={timberMat} />
                <mesh position={[-0.5, 0.32, 0.25]} geometry={draftingLegGeo} material={timberMat} />
                <mesh position={[0.5, 0.32, 0.25]} geometry={draftingLegGeo} material={timberMat} />

                {/* Unrolled Blueprint Paper */}
                <mesh position={[0, 0.7, 0]} rotation={[0, 0.1, 0]}>
                  <planeGeometry args={[0.9, 0.5]} />
                  <meshStandardMaterial color="#38BDF8" roughness={0.8} flatShading />
                </mesh>

                {/* Rolled Blueprint Scrolls */}
                <mesh
                  position={[0.35, 0.74, 0.18]}
                  rotation={[0, 0, Math.PI / 2]}
                  geometry={scrollPaperGeo}
                  material={parchmentMat}
                />
              </group>

              {/* Stacked Resource Crates */}
              <group position={[0.9, 0, -0.3]}>
                <mesh position={[0, 0.28, 0]} geometry={crateLargeGeo} material={woodCraftMat} castShadow />
                <mesh
                  position={[-0.1, 0.74, 0.05]}
                  rotation={[0, 0.25, 0]}
                  geometry={crateSmallGeo}
                  material={woodCraftMat}
                  castShadow
                />
                {/* Small Terracotta Accent Box */}
                <mesh position={[0.3, 0.2, 0.35]}>
                  <boxGeometry args={[0.35, 0.35, 0.35]} />
                  <meshStandardMaterial color="#C2410C" roughness={0.85} flatShading />
                </mesh>
              </group>
            </>
          }
        />

        {/* Glowing Warm Amber Vault Lantern */}
        <group position={[0.4, 1.4, -0.8]}>
          <mesh geometry={new THREE.SphereGeometry(0.12, 8, 8)} material={amberLanternMat} />
          {isLampOn && (
            <pointLight color="#EA580C" intensity={1.8} distance={3.5} decay={2} />
          )}
        </group>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* C. ROOM 2: UPPER ATTIC — THE FINAL WORD DEBATE PARLOR          */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 1.88, 0]}>
        <SafeGLBModel
          url={MODEL_PATHS.room2}
          position={[0, 0, 0]}
          scale={[1.3, 1.3, 1.3]}
          fallback={
            <>
              {/* Orator's Rostrum / Wooden Podium */}
              <group position={[0, 0, 0.1]}>
                <mesh position={[0, 0.42, 0]} geometry={podiumColumnGeo} material={timberMat} castShadow />
                <mesh
                  position={[0, 0.88, 0.05]}
                  rotation={[0.2, 0, 0]}
                  geometry={podiumTopGeo}
                  material={woodCraftMat}
                  castShadow
                />
                {/* Speech Notes on Podium */}
                <mesh position={[0, 0.94, 0.05]} rotation={[0.2, 0, 0]}>
                  <planeGeometry args={[0.35, 0.25]} />
                  <meshStandardMaterial color="#F4F1EA" roughness={0.85} flatShading />
                </mesh>
              </group>

              {/* Floating / Fluttering Speech Pages */}
              <group ref={floatingPapersRef} position={[0, 0, 0]}>
                <mesh position={[-0.7, 0.7, 0.3]} geometry={speechPageGeo} material={parchmentMat} />
                <mesh position={[0.65, 0.9, 0.2]} geometry={speechPageGeo} material={parchmentMat} />
                <mesh position={[-0.5, 1.2, -0.2]} geometry={speechPageGeo} material={parchmentMat} />
              </group>
            </>
          }
        />

        {/* Spotlight Beam in Attic */}
        {isLampOn && (
          <pointLight position={[0, 1.4, 0]} color="#F4F1EA" intensity={1.2} distance={2.5} />
        )}
      </group>

      {/* ------------------------------------------------------------- */}
      {/* D. ROOM 3: SUBTERRANEAN BASEMENT — SIM-CRASH CONTROL BUNKER    */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, -0.4, 0]}>
        <SafeGLBModel
          url={MODEL_PATHS.room3}
          position={[0, 0, 0]}
          scale={[1.3, 1.3, 1.3]}
          fallback={
            <>
              {/* Operator Console Desk with Terminal Screen */}
              <group position={[-0.6, 0.1, 0.2]}>
                <mesh position={[0, 0.22, 0]} geometry={consoleDeskGeo} material={timberMat} castShadow />
                {/* Glowing Green State Machine Terminal */}
                <mesh position={[0, 0.52, -0.1]} rotation={[-0.25, 0, 0]}>
                  <boxGeometry args={[0.7, 0.35, 0.05]} />
                  <primitive object={consoleScreenMat} attach="material" />
                </mesh>
              </group>

              {/* Interlocking Clockwork Safety Gears */}
              <group ref={clockworkRef} position={[0.7, 0.35, -0.4]}>
                {/* Large Rusted Bronze Gear */}
                <mesh
                  position={[0, 0, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                  geometry={gearLgGeo}
                  material={gearMat}
                />
                {/* Small Interlocking Gear */}
                <mesh
                  position={[0.5, 0.12, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                  geometry={gearSmGeo}
                  material={gearMat}
                />
              </group>
            </>
          }
        />

        {/* Flashing Crash Warning Beacon */}
        <group ref={warningBeaconRef} position={[0.8, 0.1, 0.4]}>
          <mesh
            position={[0, 0.08, 0]}
            geometry={beaconGeo}
            material={beaconActiveMat}
          />
          {isLampOn && (
            <pointLight color="#EF4444" intensity={1.5} distance={2.0} decay={2} />
          )}
        </group>
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// 4. MAIN MONOPOLY HOUSE DIORAMA SCENE COMPONENT
// Combines Board, Cutaway House, Tree of Innovation, and Wind Turbines
// ---------------------------------------------------------------------------
export default function MonopolyHouseDiorama() {
  const { isLampOn } = useStage();
  const dioramaRef = useRef();

  return (
    <group ref={dioramaRef} position={[0, 0, 0]}>
      {/* 1. Perimeter Monopoly Board with Tiles, Dice & Hopping Token */}
      <PerimeterMonopolyBoard isLampOn={isLampOn} />

      {/* 2. Centerpiece Cutaway Miniature House (Vault, Parlor, Bunker) */}
      <CutawayMiniatureHouse isLampOn={isLampOn} />

      {/* 3. Twisted Tree of Innovation Anchored in Board Courtyard */}
      <group position={[-2.1, 0.15, 1.1]} scale={[0.85, 0.85, 0.85]}>
        <TreeOfInnovation isLampOn={isLampOn} />
      </group>

      {/* 4. Courtyard Lawn Elements & Wind Turbines (GLB with Fallback) */}
      <SafeGLBModel
        url={MODEL_PATHS.lawn_stuff}
        position={[2.4, 0.16, -0.6]}
        scale={[1.5, 1.5, 1.5]}
        fallback={
          <>
            <OrigamiTurbine
              position={[2.4, 0.16, -1.6]}
              scale={0.8}
              speed={1.8}
              offset={0.4}
              isLampOn={isLampOn}
            />
            <OrigamiTurbine
              position={[2.9, 0.16, 0.2]}
              scale={0.65}
              speed={2.4}
              offset={1.2}
              isLampOn={isLampOn}
            />
          </>
        }
      />
    </group>
  );
}

