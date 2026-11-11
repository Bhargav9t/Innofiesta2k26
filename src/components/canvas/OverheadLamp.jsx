import React, { useRef, useEffect, useMemo } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { useStage } from '../../context/StageContext';
import SafeGLBModel, { MODEL_PATHS } from './ModelRegistry';

// Rest vertical position of the cord handle in local space
const REST_HANDLE_Y = -1.82;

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

// ---------------------------------------------------------------------------
// Procedural Fallback: Handcrafted Spider-Verse Industrial Cone Lamp & Hardware
// ---------------------------------------------------------------------------
function ProceduralLampFixture({
  socketMat,
  shadeExteriorMat,
  shadeInteriorReflectorMat,
  shadeRimMat,
  cordChainMat,
  onClick,
}) {
  return (
    <group onClick={onClick}>
      {/* Turned Metal Socket Assembly */}
      <mesh
        position={[0, 0.55, 0]}
        castShadow
        material={socketMat}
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
        >
          <coneGeometry args={[1.35, 0.78, 48, 1, true]} />
        </mesh>

        {/* Interior: Polished Silver Chrome Reflector Mirror */}
        <mesh
          receiveShadow
          material={shadeInteriorReflectorMat}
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
    </group>
  );
}

// ---------------------------------------------------------------------------
// Main OverheadLamp Component
// ---------------------------------------------------------------------------
export default function OverheadLamp() {
  const { isLampOn, setIsLampOn, isCameraSettled, setIsCameraSettled } = useStage();
  const { camera } = useThree();

  // Root pendulum anchor (attached to ceiling at y = 12.5)
  const pendulumAnchorRef = useRef();

  // Lamp shade assembly (tilts on cord pull & swings on release)
  const lampGroupRef = useRef();

  // Cord interaction refs
  const cordChainRef = useRef();
  const cordHandleRef = useRef();
  const filamentMatRef = useRef();
  const spotLightRef = useRef();
  const spotTargetRef = useRef();

  // Drag & pull state
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const currentStretchedYRef = useRef(0);

  // Natural grounded micro-drift
  const tiltRef = useRef({ z: 0, x: 0 });

  // Connect spotlight to target in world space
  useEffect(() => {
    if (spotLightRef.current && spotTargetRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
    }
  }, [isLampOn]);

  // Camera lookAt target vector (centered on the lamp body)
  const lookTargetRef = useRef(new THREE.Vector3(0, 1.0, 0));
  const hasAnimatedRef = useRef(isCameraSettled);

  // Initialize camera position based on lamp state
  useEffect(() => {
    if (!isLampOn) {
      camera.position.set(0, 6.2, 5.0);
      lookTargetRef.current.set(0, 6.0, 0);
      camera.lookAt(0, 6.0, 0);
      setIsCameraSettled(false);
      hasAnimatedRef.current = false;
    } else if (isLampOn && !isCameraSettled) {
      // Lamp turned on: animate camera down into diorama overview over 2.0s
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
        duration: 2.0,
        ease: 'power3.inOut',
      });

      camTl.to(
        lookTargetRef.current,
        {
          x: 0,
          y: 1.0,
          z: 0,
          duration: 2.0,
          ease: 'power3.inOut',
        },
        '<'
      );
    } else if (isLampOn && isCameraSettled) {
      camera.position.set(0, 3.8, 9.5);
      lookTargetRef.current.set(0, 1.0, 0);
      camera.lookAt(0, 1.0, 0);
      hasAnimatedRef.current = true;
    }
  }, [isLampOn, isCameraSettled, camera, setIsCameraSettled]);

  // ---------------------------------------------------------------------------
  // POWER TRIGGER & CAMERA FLIGHT (Activated on pull > 0.35 or quick click)
  // ---------------------------------------------------------------------------
  const triggerPull = () => {
    if (isLampOn) {
      setIsLampOn(false);
      return;
    }

    // Flash tungsten filament emissive intensity to acid lime
    if (filamentMatRef.current && filamentMatRef.current.color) {
      gsap.to(filamentMatRef.current.color, {
        r: 0.831, // #D4FF00
        g: 1.0,
        b: 0.0,
        duration: 0.12,
      });
    }

    // Turn on the lamp (burst of warm amber & spotlight)
    setIsLampOn(true);
  };

  // ---------------------------------------------------------------------------
  // 1. POINTER DRAG & RUBBER-BAND RESISTANCE (onPointerDown & onPointerMove)
  // ---------------------------------------------------------------------------
  const handlePointerDown = (e) => {
    if (isLampOn) return;
    e.stopPropagation();
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    currentStretchedYRef.current = 0;
    e.target.setPointerCapture?.(e.pointerId);
    document.body.style.cursor = 'grabbing';

    // Kill any active GSAP tweens on cord and lamp refs
    if (cordHandleRef.current) gsap.killTweensOf(cordHandleRef.current.position);
    if (cordChainRef.current) gsap.killTweensOf(cordChainRef.current.scale);
    if (lampGroupRef.current) gsap.killTweensOf(lampGroupRef.current.rotation);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || isLampOn) return;
    e.stopPropagation();

    // Raw downward pull distance (screen Y increases downward)
    const rawDeltaY = Math.max(0, e.clientY - dragStartYRef.current);

    // Logarithmic rubber-band resistance clamped to max 1.4 units
    const stretchedY = Math.min(1.4, Math.log1p(rawDeltaY * 0.04) * 0.85);
    currentStretchedYRef.current = stretchedY;

    // Dynamically lower pull handle
    if (cordHandleRef.current) {
      cordHandleRef.current.position.y = REST_HANDLE_Y - stretchedY;
    }

    // Stretch ball-chain cylinder vertically
    if (cordChainRef.current) {
      cordChainRef.current.scale.y = 1 + stretchedY * 0.65;
    }

    // Tilt overhead lamp shade assembly slightly toward pull direction
    if (lampGroupRef.current) {
      lampGroupRef.current.rotation.z = stretchedY * 0.08;
      lampGroupRef.current.rotation.x = stretchedY * 0.05;
    }
  };

  // ---------------------------------------------------------------------------
  // 2. ELASTIC SNAP-BACK / SPRING RECOIL & 3. DAMPED PENDULUM SWING (onPointerUp)
  // ---------------------------------------------------------------------------
  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
    document.body.style.cursor = '';

    const stretchedY = currentStretchedYRef.current;

    // Elastic snap-back for handle back to restY
    if (cordHandleRef.current) {
      gsap.to(cordHandleRef.current.position, {
        y: REST_HANDLE_Y,
        duration: 1.15,
        ease: 'elastic.out(1.35, 0.25)',
      });
    }

    // Recoil ball-chain scale back to 1
    if (cordChainRef.current) {
      gsap.to(cordChainRef.current.scale, {
        y: 1,
        duration: 1.15,
        ease: 'elastic.out(1.35, 0.25)',
      });
    }

    // Damped pendulum swing for lamp fixture back to [0, 0, 0]
    if (lampGroupRef.current) {
      gsap.to(lampGroupRef.current.rotation, {
        x: 0,
        z: 0,
        duration: 2.4,
        ease: 'elastic.out(1.1, 0.18)',
      });
    }

    // Trigger ignition if user pulled past threshold
    if (stretchedY > 0.35) {
      triggerPull();
    }
  };

  // Quick click handler for instant cord snap
  const handleClick = (e) => {
    e.stopPropagation();
    if (isLampOn) return;

    if (cordHandleRef.current) {
      gsap.timeline()
        .to(cordHandleRef.current.position, {
          y: REST_HANDLE_Y - 0.5,
          duration: 0.12,
          ease: 'power2.in',
        })
        .to(cordHandleRef.current.position, {
          y: REST_HANDLE_Y,
          duration: 1.15,
          ease: 'elastic.out(1.35, 0.25)',
        });
    }

    if (cordChainRef.current) {
      gsap.timeline()
        .to(cordChainRef.current.scale, {
          y: 1 + 0.5 * 0.65,
          duration: 0.12,
          ease: 'power2.in',
        })
        .to(cordChainRef.current.scale, {
          y: 1,
          duration: 1.15,
          ease: 'elastic.out(1.35, 0.25)',
        });
    }

    if (lampGroupRef.current) {
      gsap.timeline()
        .to(lampGroupRef.current.rotation, {
          z: 0.5 * 0.08,
          x: 0.5 * 0.05,
          duration: 0.12,
          ease: 'power2.in',
        })
        .to(lampGroupRef.current.rotation, {
          x: 0,
          z: 0,
          duration: 2.4,
          ease: 'elastic.out(1.1, 0.18)',
        });
    }

    triggerPull();
  };

  // ---------------------------------------------------------------------------
  // GROUNDED AMBIENT PENDULUM SWAY (useFrame)
  // Sways gently from ceiling anchor when not actively being dragged
  // ---------------------------------------------------------------------------
  useFrame((state, delta) => {
    if (!isCameraSettled) {
      camera.lookAt(lookTargetRef.current);
    }

    if (isLampOn) return;

    // Apply subtle micro-drift from ceiling only when user is not dragging
    if (!isDraggingRef.current && pendulumAnchorRef.current) {
      const time = state.clock.getElapsedTime();
      const ambientZ = Math.sin(time * 0.8) * 0.0035;
      const ambientX = Math.cos(time * 0.6) * 0.0025;

      const mouseTargetZ = -THREE.MathUtils.clamp(state.pointer.x * 0.007, -0.008, 0.008);
      const mouseTargetX = THREE.MathUtils.clamp(state.pointer.y * 0.004, -0.006, 0.006);

      tiltRef.current.z = THREE.MathUtils.damp(tiltRef.current.z, ambientZ + mouseTargetZ, 2.8, delta);
      tiltRef.current.x = THREE.MathUtils.damp(tiltRef.current.x, ambientX + mouseTargetX, 2.8, delta);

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
    color: isLampOn ? '#D4FF00' : '#94A3B8',
    metalness: 0.95,
    roughness: 0.16,
  }), [isLampOn]);

  // Exterior Shade with Spider-Verse Halftone Texture
  const shadeExteriorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#1E1B24' : '#14131A',
    map: halftoneTexture,
    metalness: 0.85,
    roughness: 0.25,
    side: THREE.FrontSide,
  }), [isLampOn, halftoneTexture]);

  // Interior Mirror Reflector (High Chrome Specular)
  const shadeInteriorReflectorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#FFFFFF' : '#E2E8F0',
    metalness: 0.98,
    roughness: 0.05,
    side: THREE.BackSide,
  }), [isLampOn]);

  // Polished Chrome Rim Ring
  const shadeRimMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D4FF00' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.06,
  }), [isLampOn]);

  // Crystal Glass Envelope
  const bulbGlassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: isLampOn ? '#FFFFFF' : '#FFFFFF',
    transmission: 0.95,
    opacity: 0.9,
    transparent: true,
    roughness: 0.03,
    ior: 1.54,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  }), [isLampOn]);

  // Tungsten Filament Material
  const filamentMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: isLampOn ? '#D4FF00' : '#64748B',
  }), [isLampOn]);

  // Beaded Chrome Chain & Hardware
  const cordChainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#FFFFFF' : '#E2E8F0',
    metalness: 0.95,
    roughness: 0.14,
  }), [isLampOn]);

  const cordBeadMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D4FF00' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.08,
  }), [isLampOn]);

  const cordHandleMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D4FF00' : '#CBD5E1',
    metalness: 0.92,
    roughness: 0.16,
    emissive: isLampOn ? '#D4FF00' : '#000000',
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
      {/* 2. LAMP FIXTURE GROUP (Positioned at y = -6.3 -> World y = 6.2)*/}
      {/* Tilts slightly toward pull direction & swings like a pendulum  */}
      {/* ------------------------------------------------------------- */}
      <group ref={lampGroupRef} position={[0, -6.3, 0]}>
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

        {/* Load GLB Model if available, or fall back to procedural fixture */}
        <SafeGLBModel
          url={MODEL_PATHS.overhead_lamp}
          fallback={
            <ProceduralLampFixture
              socketMat={socketMat}
              shadeExteriorMat={shadeExteriorMat}
              shadeInteriorReflectorMat={shadeInteriorReflectorMat}
              shadeRimMat={shadeRimMat}
              cordChainMat={cordChainMat}
              onClick={handleClick}
            />
          }
        />

        {/* Glass Bulb & Filament Envelope */}
        <group position={[0, -0.15, 0]} onClick={handleClick}>
          {/* Transparent Optical Glass Envelope */}
          <mesh material={bulbGlassMat}>
            <sphereGeometry args={[0.26, 32, 32]} />
          </mesh>

          {/* Tungsten Filament */}
          <mesh ref={filamentMatRef} material={filamentMat}>
            <torusGeometry args={[0.08, 0.02, 16, 32]} />
          </mesh>

          {/* Active Filament Core Light (Blazing Acid Lime when ON) */}
          {isLampOn && (
            <pointLight
              color="#D4FF00"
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
              color="#FFFFFF"
              intensity={110}
              angle={0.65}
              penumbra={0.5}
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0001}
            />

            <pointLight
              position={[0, -0.2, 0]}
              color="#D4FF00"
              intensity={25}
              distance={9}
              decay={1.8}
            />

            <mesh position={[0, -3.75, 0]}>
              <cylinderGeometry args={[0.25, 4.8, 7.5, 32, 1, true]} />
              <meshBasicMaterial
                color="#D4FF00"
                transparent
                opacity={0.07}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </>
        )}

        {/* ----------------------------------------------------------- */}
        {/* 3. INTERACTIVE PULL-CORD WITH HIT CYLINDER & GSAP PHYSICS   */}
        {/* Positioned at x = 1.44, exactly 0.09 past the 1.35 brim     */}
        {/* ----------------------------------------------------------- */}
        <group position={[1.44, 0.50, 0]}>
          {/* Invisible expanded hit-cylinder around pull-cord & pull-tab for easy grabbing */}
          {!isLampOn && (
            <mesh
              position={[0, -0.9, 0]}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onClick={handleClick}
              visible={false}
            >
              <cylinderGeometry args={[0.35, 0.35, 2.5, 16]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          )}

          {/* Ball-chain cylinder (stretches vertically via scale.y) */}
          <group ref={cordChainRef} position={[0, 0, 0]}>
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
          </group>

          {/* Interactive Pull-Tab Weighted Handle (lowered via position.y) */}
          <group
            ref={cordHandleRef}
            position={[0, REST_HANDLE_Y, 0]}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onClick={handleClick}
          >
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
