import React, { useRef, useEffect, useMemo } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { useStage } from '../../context/StageContext';

// Helper to create a stylized Spider-Verse Ben-Day / Halftone dot texture
function createSpiderverseHalftoneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#161618';
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = '#222328';
  const spacing = 16;
  for (let x = 0; x < 128; x += spacing) {
    for (let y = 0; y < 128; y += spacing) {
      ctx.beginPath();
      ctx.arc(x + 8, y + 8, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 5);
  return texture;
}

export default function OverheadLamp() {
  const { isLampOn, setIsLampOn, isCameraSettled, setIsCameraSettled } = useStage();
  const { camera } = useThree();

  // Root pendulum anchor (sways from ceiling anchor at y = 12.5)
  const pendulumAnchorRef = useRef();
  const lampBodyRef = useRef();
  const cordGroupRef = useRef();
  const spotLightRef = useRef();
  const spotTargetRef = useRef();

  // Dragging state
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const currentDragYRef = useRef(0);

  // Grounded realistic physics state
  const tiltRef = useRef({ z: 0, x: 0 });

  // Connect spotlight to target object
  useEffect(() => {
    if (spotLightRef.current && spotTargetRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
    }
  }, [isLampOn]);

  // Camera lookAt target vector (centered on the lamp body)
  const lookTargetRef = useRef(new THREE.Vector3(0, 6.0, 0));
  const hasAnimatedRef = useRef(false);

  // Initialize camera position based on lamp state (framed centered & clean)
  useEffect(() => {
    if (!isLampOn) {
      camera.position.set(0, 6.2, 5.0);
      lookTargetRef.current.set(0, 6.0, 0);
      camera.lookAt(0, 6.0, 0);
      setIsCameraSettled(false);
      hasAnimatedRef.current = false;
    } else if (isLampOn && isCameraSettled) {
      camera.position.set(0, 3.8, 9.5);
      lookTargetRef.current.set(0, 1.0, 0);
      camera.lookAt(0, 1.0, 0);
      hasAnimatedRef.current = true;
    }
  }, [isLampOn, isCameraSettled, camera, setIsCameraSettled]);

  // Trigger cord pull & GSAP camera pan
  const triggerPull = () => {
    if (isLampOn) return;

    // Physical downward jolt on the lamp body
    if (lampBodyRef.current) {
      gsap.to(lampBodyRef.current.position, {
        y: -6.36,
        duration: 0.12,
        ease: 'power2.in',
        yoyo: true,
        repeat: 1,
      });
    }

    // Cord stretch and snap-back with crisp spring recoil
    if (cordGroupRef.current) {
      const tl = gsap.timeline();
      tl.to(cordGroupRef.current.position, {
        y: 0.1,
        duration: 0.14,
        ease: 'power2.in',
      }).to(cordGroupRef.current.position, {
        y: 0.50,
        duration: 0.65,
        ease: 'elastic.out(1.4, 0.35)',
      });
    }

    // Turn on the lamp (burst of warm amber & spotlight)
    setIsLampOn(true);

    // GSAP Camera Transition from [0, 6.2, 5.0] down to Hero diorama overview at [0, 3.8, 9.5] over 2.2s
    hasAnimatedRef.current = true;
    const camTl = gsap.timeline({
      onComplete: () => {
        setIsCameraSettled(true);
      },
    });

    camTl.to(camera.position, {
      x: 0,
      y: 3.8,
      z: 9.5,
      duration: 2.2,
      ease: 'power3.inOut',
    });

    camTl.to(
      lookTargetRef.current,
      {
        x: 0,
        y: 1.0,
        z: 0,
        duration: 2.2,
        ease: 'power3.inOut',
      },
      '<'
    );
  };

  // Pointer drag interaction handlers
  const handlePointerDown = (e) => {
    if (isLampOn) return;
    e.stopPropagation();
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    currentDragYRef.current = 0;
    e.target.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || isLampOn) return;
    const deltaY = e.clientY - dragStartYRef.current;
    if (deltaY > 0) {
      currentDragYRef.current = Math.min(deltaY * 0.004, 0.4);
      if (cordGroupRef.current) {
        cordGroupRef.current.position.y = 0.50 - currentDragYRef.current;
      }
      if (deltaY > 30) {
        isDraggingRef.current = false;
        triggerPull();
      }
    }
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
    if (currentDragYRef.current > 0.1) {
      triggerPull();
    } else {
      if (cordGroupRef.current) {
        gsap.to(cordGroupRef.current.position, {
          y: 0.50,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isLampOn) {
      triggerPull();
    }
  };

  // ---------------------------------------------------------------------------
  // GROUNDED, REALISTIC PENDULUM SWAY (useFrame)
  // Suspended from ceiling anchor at y = 12.5; subtle natural micro-drift
  // ---------------------------------------------------------------------------
  useFrame((state, delta) => {
    if (!isCameraSettled) {
      camera.lookAt(lookTargetRef.current);
    }

    if (isLampOn) return;

    const time = state.clock.getElapsedTime();

    // 1. Natural subtle micro-drift of a heavy fixture (0.0035 rad ≈ 0.2 deg)
    const ambientZ = Math.sin(time * 0.8) * 0.0035;
    const ambientX = Math.cos(time * 0.6) * 0.0025;

    // 2. Controlled, grounded mouse reaction (strictly clamped to max ±0.008 rad)
    const mouseTargetZ = -THREE.MathUtils.clamp(state.pointer.x * 0.007, -0.008, 0.008);
    const mouseTargetX = THREE.MathUtils.clamp(state.pointer.y * 0.004, -0.006, 0.006);

    // 3. Smooth critical damping
    tiltRef.current.z = THREE.MathUtils.damp(tiltRef.current.z, ambientZ + mouseTargetZ, 2.8, delta);
    tiltRef.current.x = THREE.MathUtils.damp(tiltRef.current.x, ambientX + mouseTargetX, 2.8, delta);

    if (pendulumAnchorRef.current) {
      pendulumAnchorRef.current.rotation.z = tiltRef.current.z;
      pendulumAnchorRef.current.rotation.x = tiltRef.current.x;
    }
  });

  // ---------------------------------------------------------------------------
  // MEMOIZED HIGH-CONTRAST NOIR & CHROMATIC SPECULAR MATERIALS
  // ---------------------------------------------------------------------------
  const halftoneTexture = useMemo(() => createSpiderverseHalftoneTexture(), []);

  // Braided Suspension Cable: Distinct brushed steel tone with specular glint
  const cableMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#94A3B8',
    roughness: 0.28,
    metalness: 0.9,
  }), []);

  // Turned Nickel & Steel Socket
  const socketMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#94A3B8',
    metalness: 0.95,
    roughness: 0.16,
  }), [isLampOn]);

  // Exterior Shade with Spider-Verse Halftone Texture
  const shadeExteriorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#27272A' : '#141416',
    map: halftoneTexture,
    metalness: 0.85,
    roughness: 0.25,
    side: THREE.FrontSide,
  }), [isLampOn, halftoneTexture]);

  // Interior Mirror Reflector (High Chrome Specular)
  const shadeInteriorReflectorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#C2410C' : '#E2E8F0',
    metalness: 0.98,
    roughness: 0.05,
    side: THREE.BackSide,
  }), [isLampOn]);

  // Polished Chrome Rim Ring
  const shadeRimMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.06,
  }), [isLampOn]);

  // Crystal Glass Envelope
  const bulbGlassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: isLampOn ? '#F4F1EA' : '#FFFFFF',
    transmission: 0.95,
    opacity: 0.9,
    transparent: true,
    roughness: 0.03,
    ior: 1.54,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  }), [isLampOn]);

  // Tungsten Filament
  const filamentColdMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#64748B',
    metalness: 0.9,
    roughness: 0.2,
  }), []);

  const filamentHotMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#EA580C',
  }), []);

  // Beaded Chrome Chain & Hardware
  const cordChainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#E2E8F0',
    metalness: 0.95,
    roughness: 0.14,
  }), [isLampOn]);

  const cordBeadMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#EA580C' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.08,
  }), [isLampOn]);

  const cordHandleMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#EA580C' : '#CBD5E1',
    metalness: 0.92,
    roughness: 0.16,
    emissive: isLampOn ? '#EA580C' : '#000000',
    emissiveIntensity: isLampOn ? 0.6 : 0,
  }), [isLampOn]);

  return (
    /* ------------------------------------------------------------- */
    /* 1. ROOT PENDULUM ANCHORED ABOVE VIEWPORT CEILING (y = 12.5)   */
    /* The string physically spans through the top of the browser!    */
    /* ------------------------------------------------------------- */
    <group ref={pendulumAnchorRef} position={[0, 12.5, 0]}>
      {/* Ceiling Mounting Rose Canopy (above browser top) */}
      <mesh position={[0, 0, 0]} material={socketMat}>
        <cylinderGeometry args={[0.18, 0.22, 0.14, 24]} />
      </mesh>

      {/* Heavy Steel Suspension Cable (Spans from ceiling at y = 0 down to socket at y = -5.75) */}
      <mesh position={[0, -2.875, 0]} material={cableMat} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 5.75, 16]} />
      </mesh>

      {/* Cable Strain-Relief Hex Collet where string enters the lamp */}
      <mesh position={[0, -5.74, 0]} material={socketMat}>
        <cylinderGeometry args={[0.055, 0.075, 0.12, 16]} />
      </mesh>

      {/* ------------------------------------------------------------- */}
      {/* 2. LAMP BODY (Positioned at y = -6.3 -> World y = 6.2)         */}
      {/* ------------------------------------------------------------- */}
      <group ref={lampBodyRef} position={[0, -6.3, 0]}>
        {/* Invisible hit box for easy clicking anywhere around the lamp */}
        {!isLampOn && (
          <mesh
            position={[0, -0.2, 0]}
            onClick={handleClick}
            visible={false}
          >
            <cylinderGeometry args={[2.0, 2.0, 3.0, 16]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        )}

        {/* Turned Metal Socket Assembly */}
        <mesh
          position={[0, 0.55, 0]}
          castShadow
          material={socketMat}
          onClick={handleClick}
        >
          <cylinderGeometry args={[0.22, 0.26, 0.42, 32]} />
        </mesh>

        {/* Socket Knurled Collar Ring */}
        <mesh position={[0, 0.40, 0]} material={cordChainMat}>
          <torusGeometry args={[0.26, 0.02, 16, 32]} />
        </mesh>

        {/* Sculpted cast bracket arm for pull string (extends neatly to x = 1.44) */}
        <group position={[0, 0.50, 0]}>
          {/* Horizontal cast support arm connecting socket collar to chain drop */}
          <mesh position={[0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={socketMat}>
            <cylinderGeometry args={[0.016, 0.016, 1.20, 16]} />
          </mesh>

          {/* Chrome Eyelet Guide Ring where cord drops */}
          <mesh position={[1.44, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={cordChainMat}>
            <torusGeometry args={[0.046, 0.014, 12, 24]} />
          </mesh>
        </group>

        {/* Industrial Cone Shade */}
        <group position={[0, 0.15, 0]}>
          {/* Exterior: Matte Charcoal with Ben-Day Halftone */}
          <mesh
            castShadow
            receiveShadow
            material={shadeExteriorMat}
            onClick={handleClick}
          >
            <coneGeometry args={[1.35, 0.78, 48, 1, true]} />
          </mesh>

          {/* Interior: Polished Silver Chrome Reflector Mirror */}
          <mesh
            receiveShadow
            material={shadeInteriorReflectorMat}
            onClick={handleClick}
          >
            <coneGeometry args={[1.34, 0.77, 48, 1, true]} />
          </mesh>

          {/* Polished Chrome Lip Ring around bottom brim */}
          <mesh
            position={[0, -0.39, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={shadeRimMat}
          >
            <torusGeometry args={[1.35, 0.024, 16, 48]} />
          </mesh>
        </group>

        {/* Glass Bulb & Filament Envelope */}
        <group position={[0, -0.15, 0]} onClick={handleClick}>
          {/* Transparent Optical Glass Envelope */}
          <mesh material={bulbGlassMat}>
            <sphereGeometry args={[0.26, 32, 32]} />
          </mesh>

          {/* Tungsten Filament */}
          <mesh material={isLampOn ? filamentHotMat : filamentColdMat}>
            <torusGeometry args={[0.08, 0.02, 16, 32]} />
          </mesh>

          {/* Active Filament Core Light (Blazing Orange when ON) */}
          {isLampOn && (
            <pointLight
              color="#EA580C"
              intensity={45}
              distance={9}
              decay={1.8}
            />
          )}
        </group>

        {/* Target object for Spotlight in world space */}
        <mesh
          ref={spotTargetRef}
          position={[0, -6.2, 0]}
          visible={false}
        >
          <boxGeometry args={[0.1, 0.1, 0.1]} />
        </mesh>

        {/* Volumetric SpotLight & Light Cone Beam ONLY when ON */}
        {isLampOn && (
          <>
            <spotLight
              ref={spotLightRef}
              position={[0, -0.15, 0]}
              color="#EA580C"
              intensity={110}
              angle={0.65}
              penumbra={0.5}
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0001}
            />

            <pointLight
              position={[0, -0.2, 0]}
              color="#D97706"
              intensity={25}
              distance={9}
              decay={1.8}
            />

            <mesh position={[0, -3.75, 0]}>
              <cylinderGeometry args={[0.25, 4.8, 7.5, 32, 1, true]} />
              <meshBasicMaterial
                color="#EA580C"
                transparent
                opacity={0.09}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </>
        )}

        {/* ----------------------------------------------------------- */}
        {/* 3. BEADED PULL-CORD AT CLEAN, TIGHT DISTANCE (x = 1.44)     */}
        {/* Just 0.09 units outside the 1.35 brim — close, clean, grounded! */}
        {/* ----------------------------------------------------------- */}
        <group
          ref={cordGroupRef}
          position={[1.44, 0.50, 0]}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleClick}
          className="cursor-pointer"
        >
          {/* Chrome suspension chain line */}
          <mesh position={[0, -0.85, 0]} material={cordChainMat} castShadow>
            <cylinderGeometry args={[0.008, 0.008, 1.7, 8]} />
          </mesh>

          {/* Polished Chrome Ball-Chain Spheres */}
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              position={[0, -0.20 * (i + 1), 0]}
              material={cordBeadMat}
              castShadow
            >
              <sphereGeometry args={[0.026, 16, 16]} />
            </mesh>
          ))}

          {/* Interactive Pull-Tab Weighted Handle */}
          <group position={[0, -1.82, 0]}>
            {/* Chrome Top Ring */}
            <mesh position={[0, 0.06, 0]} material={cordChainMat}>
              <torusGeometry args={[0.040, 0.012, 12, 24]} />
            </mesh>

            {/* Turned Metal Barrel */}
            <mesh position={[0, 0, 0]} material={cordHandleMat} castShadow>
              <cylinderGeometry args={[0.046, 0.036, 0.15, 24]} />
            </mesh>

            {/* Chrome Bottom Bead */}
            <mesh position={[0, -0.085, 0]} material={cordBeadMat}>
              <sphereGeometry args={[0.040, 20, 20]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
