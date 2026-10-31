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
  ctx.fillStyle = '#141416';
  ctx.fillRect(0, 0, 128, 128);

  // Stylized Ben-Day dot grid
  ctx.fillStyle = '#222328';
  const spacing = 16;
  for (let x = 0; x < 128; x += spacing) {
    for (let y = 0; y < 128; y += spacing) {
      ctx.beginPath();
      ctx.arc(x + 8, y + 8, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  return texture;
}

export default function OverheadLamp() {
  const { isLampOn, setIsLampOn, isCameraSettled, setIsCameraSettled } = useStage();
  const { camera } = useThree();

  // Root pendulum anchor (sways from the ceiling mount at y = 11.2)
  const pendulumGroupRef = useRef();
  const cordGroupRef = useRef();
  const spotLightRef = useRef();
  const spotTargetRef = useRef();

  // Dragging state
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const currentDragYRef = useRef(0);

  // Pendulum Physics Simulation State
  const physicsRef = useRef({
    angleZ: 0,
    velZ: 0,
    angleX: 0,
    velX: 0,
    cordAngleZ: 0,
    cordVelZ: 0,
    prevPointerX: 0,
    prevPointerY: 0,
  });

  // Connect spotlight to target object
  useEffect(() => {
    if (spotLightRef.current && spotTargetRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
    }
  }, [isLampOn]);

  // Camera lookAt target vector (centered on the larger hanging lamp)
  const lookTargetRef = useRef(new THREE.Vector3(0, 7.0, 0));
  const hasAnimatedRef = useRef(false);

  // Initialize camera position based on lamp state (closer & commanding framing)
  useEffect(() => {
    if (!isLampOn) {
      camera.position.set(0, 7.6, 7.8);
      lookTargetRef.current.set(0, 7.0, 0);
      camera.lookAt(0, 7.0, 0);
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

    // Give the pendulum a sharp recoil kick from the downward pull on the right
    physicsRef.current.velZ += 0.08;
    physicsRef.current.cordVelZ -= 0.12;

    // Cord stretch and snap-back with stepped spring recoil
    if (cordGroupRef.current) {
      const tl = gsap.timeline();
      tl.to(cordGroupRef.current.position, {
        y: -0.55,
        duration: 0.14,
        ease: 'power2.in',
      }).to(cordGroupRef.current.position, {
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1.4, 0.35)',
      });
    }

    // Turn on the lamp (burst of warm amber & spotlight)
    setIsLampOn(true);

    // GSAP Camera Transition from [0, 7.6, 7.8] looking at [0, 7.0, 0]
    // down to Hero diorama overview at [0, 3.8, 9.5] looking at [0, 1.0, 0] over 2.2s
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
      currentDragYRef.current = Math.min(deltaY * 0.005, 0.6);
      if (cordGroupRef.current) {
        cordGroupRef.current.position.y = -currentDragYRef.current;
      }
      // Apply torque to the lamp as user pulls down
      physicsRef.current.velZ = Math.min(physicsRef.current.velZ + 0.004, 0.05);

      if (deltaY > 40) {
        isDraggingRef.current = false;
        triggerPull();
      }
    }
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
    if (currentDragYRef.current > 0.12) {
      triggerPull();
    } else {
      if (cordGroupRef.current) {
        gsap.to(cordGroupRef.current.position, {
          y: 0,
          duration: 0.35,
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
  // PENDULUM HANGING PHYSICS LOOP (useFrame)
  // Harmonic oscillation anchored to ceiling mount with mouse breeze interaction
  // ---------------------------------------------------------------------------
  useFrame((state, delta) => {
    // Keep camera facing lookTargetRef during the initial lamp pull-down transition
    if (!isCameraSettled) {
      camera.lookAt(lookTargetRef.current);
    }

    const p = physicsRef.current;

    // Mouse breeze disturbance
    const pointerDeltaX = state.pointer.x - p.prevPointerX;
    const pointerDeltaY = state.pointer.y - p.prevPointerY;
    p.prevPointerX = state.pointer.x;
    p.prevPointerY = state.pointer.y;

    if (!isLampOn) {
      p.velZ += pointerDeltaX * 0.015;
      p.velX += pointerDeltaY * 0.01;
    }

    // Ambient draft
    const time = state.clock.getElapsedTime();
    const draftZ = Math.sin(time * 0.8) * 0.0006;
    const draftX = Math.cos(time * 0.65) * 0.0004;

    // Second-order damped harmonic pendulum physics
    const gravityK = 2.8;
    const damping = 0.982;

    p.velZ += (-gravityK * p.angleZ + draftZ) * delta;
    p.velZ *= damping;
    p.angleZ += p.velZ;

    p.velX += (-gravityK * p.angleX + draftX) * delta;
    p.velX *= damping;
    p.angleX += p.velX;

    // Secondary chain inertia lag
    p.cordVelZ += (-4.2 * (p.cordAngleZ - p.angleZ)) * delta;
    p.cordVelZ *= 0.96;
    p.cordAngleZ += p.cordVelZ;

    // Spider-Verse discrete frame quantization ("On the Twos" - 24 FPS quantize)
    const quantizeStep = 1 / 180;
    const displayAngleZ = Math.round(p.angleZ / quantizeStep) * quantizeStep;
    const displayAngleX = Math.round(p.angleX / quantizeStep) * quantizeStep;
    const displayCordZ = Math.round((p.cordAngleZ - p.angleZ) / quantizeStep) * quantizeStep;

    if (pendulumGroupRef.current) {
      pendulumGroupRef.current.rotation.z = displayAngleZ;
      pendulumGroupRef.current.rotation.x = displayAngleX;
    }

    if (cordGroupRef.current) {
      cordGroupRef.current.rotation.z = displayCordZ;
    }
  });

  // ---------------------------------------------------------------------------
  // MEMOIZED SPIDER-VERSE × MONOCHROME NOIR MATERIALS
  // ---------------------------------------------------------------------------
  const halftoneTexture = useMemo(() => createSpiderverseHalftoneTexture(), []);

  // Ceiling Mount Flange Material
  const ceilingMountMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#18181B',
    roughness: 0.35,
    metalness: 0.85,
  }), []);

  // Braided Suspension Cable
  const cableMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#121316',
    roughness: 0.6,
    metalness: 0.7,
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

  // Spider-Verse Chromatic Aberration Fringe Rings (Cyan / Magenta split)
  const cyanFringeMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#00FFFF',
    transparent: true,
    opacity: isLampOn ? 0.0 : 0.45,
    blending: THREE.AdditiveBlending,
  }), [isLampOn]);

  const magentaFringeMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#FF0055',
    transparent: true,
    opacity: isLampOn ? 0.0 : 0.45,
    blending: THREE.AdditiveBlending,
  }), [isLampOn]);

  // Crystal Glass Envelope
  const bulbGlassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: isLampOn ? '#F4F1EA' : '#FFFFFF',
    transmission: 0.95,
    opacity: 0.88,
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
    <group position={[0, 0, 0]}>
      {/* ------------------------------------------------------------- */}
      {/* 1. INDUSTRIAL CEILING MOUNT FIXTURE (At y = 11.2)             */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 11.2, 0]}>
        {/* Circular Ceiling Rose Flange */}
        <mesh material={ceilingMountMat}>
          <cylinderGeometry args={[0.7, 0.75, 0.12, 32]} />
        </mesh>

        {/* 4 Hex Mounting Bolts around Flange */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.52, -0.06, Math.sin(angle) * 0.52]}
            material={socketMat}
          >
            <cylinderGeometry args={[0.045, 0.045, 0.06, 6]} />
          </mesh>
        ))}

        {/* Heavy Cast Iron Suspension Eyelet Hook */}
        <mesh position={[0, -0.15, 0]} rotation={[0, 0, 0]} material={socketMat}>
          <torusGeometry args={[0.15, 0.038, 16, 24]} />
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 2. ROOT PENDULUM SWAY GROUP (Anchored at Ceiling Hook [0, 11.2, 0]) */}
      {/* ------------------------------------------------------------- */}
      <group ref={pendulumGroupRef} position={[0, 11.2, 0]}>
        {/* Braided Industrial Steel Cable dropping 3.7m to the lamp socket */}
        <mesh position={[0, -1.85, 0]} material={cableMat}>
          <cylinderGeometry args={[0.024, 0.024, 3.7, 16]} />
        </mesh>

        {/* Cable Strain-Relief Collar just above socket */}
        <mesh position={[0, -3.6, 0]} material={socketMat}>
          <cylinderGeometry args={[0.08, 0.08, 0.15, 24]} />
        </mesh>

        {/* ----------------------------------------------------------- */}
        {/* 3. SCALED-UP COMMANDING LAMP ASSEMBLY (Centered at y = -3.8) */}
        {/* ----------------------------------------------------------- */}
        <group position={[0, -3.8, 0]} scale={[1.65, 1.65, 1.65]}>
          {/* Invisible Expanded Hitbox for effortless clicks */}
          {!isLampOn && (
            <mesh
              position={[0, -0.6, 0]}
              onClick={handleClick}
              visible={false}
            >
              <cylinderGeometry args={[2.5, 2.5, 4.0, 16]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          )}

          {/* Turned Metal Socket Housing (High Specular Reflections) */}
          <mesh
            position={[0, 0.55, 0]}
            castShadow
            material={socketMat}
            onClick={handleClick}
          >
            <cylinderGeometry args={[0.2, 0.24, 0.38, 32]} />
          </mesh>

          {/* Sleek Cantilever Bracket Arm holding pull cord far from shade */}
          <group position={[0, 0.55, 0]}>
            {/* Horizontal Chrome Bracket Rod extending to x = 1.65 */}
            <mesh position={[0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={socketMat}>
              <cylinderGeometry args={[0.022, 0.022, 1.7, 16]} />
            </mesh>

            {/* Support Strut Angle */}
            <mesh position={[0.45, -0.15, 0]} rotation={[0, 0, -Math.PI / 4]} material={socketMat}>
              <cylinderGeometry args={[0.016, 0.016, 0.45, 12]} />
            </mesh>

            {/* Chrome Eyelet Bushing Ring where cord drops */}
            <mesh position={[1.7, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={cordChainMat}>
              <torusGeometry args={[0.07, 0.02, 12, 24]} />
            </mesh>
          </group>

          {/* Industrial Cone Shade with Spider-Verse Halftone Texture */}
          <group position={[0, 0.15, 0]}>
            {/* Exterior: Matte Charcoal with Ben-Day Halftone */}
            <mesh
              castShadow
              receiveShadow
              material={shadeExteriorMat}
              onClick={handleClick}
            >
              <coneGeometry args={[1.18, 0.84, 48, 1, true]} />
            </mesh>

            {/* Interior: Polished Silver Chrome Reflector Mirror */}
            <mesh
              receiveShadow
              material={shadeInteriorReflectorMat}
              onClick={handleClick}
            >
              <coneGeometry args={[1.17, 0.83, 48, 1, true]} />
            </mesh>

            {/* Polished Chrome Lip Ring around bottom brim */}
            <mesh
              position={[0, -0.42, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              material={shadeRimMat}
            >
              <torusGeometry args={[1.18, 0.026, 16, 48]} />
            </mesh>

            {/* Spider-Verse Chromatic Aberration Fringe Rings (Cyan / Magenta offset) */}
            <mesh
              position={[-0.015, -0.42, 0.01]}
              rotation={[Math.PI / 2, 0, 0]}
              material={cyanFringeMat}
            >
              <torusGeometry args={[1.182, 0.018, 8, 48]} />
            </mesh>

            <mesh
              position={[0.015, -0.42, -0.01]}
              rotation={[Math.PI / 2, 0, 0]}
              material={magentaFringeMat}
            >
              <torusGeometry args={[1.182, 0.018, 8, 48]} />
            </mesh>
          </group>

          {/* Glass Bulb & Filament Envelope */}
          <group position={[0, -0.15, 0]} onClick={handleClick}>
            {/* Transparent Optical Glass Envelope */}
            <mesh material={bulbGlassMat}>
              <sphereGeometry args={[0.24, 32, 32]} />
            </mesh>

            {/* Tungsten Filament */}
            <mesh material={isLampOn ? filamentHotMat : filamentColdMat}>
              <torusGeometry args={[0.075, 0.02, 16, 32]} />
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
            position={[0, -7.5, 0]}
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

              {/* Volumetric light cone */}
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

          {/* --------------------------------------------------------- */}
          {/* 4. BEADED PULL-CORD AT AMPLE DISTANCE (At x = 1.7)        */}
          {/* --------------------------------------------------------- */}
          <group
            ref={cordGroupRef}
            position={[1.7, 0.45, 0]}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onClick={handleClick}
            className="cursor-pointer"
          >
            {/* Chrome suspension chain line */}
            <mesh position={[0, -1.0, 0]} material={cordChainMat} castShadow>
              <cylinderGeometry args={[0.009, 0.009, 2.0, 8]} />
            </mesh>

            {/* Polished Chrome Ball-Chain Spheres */}
            {Array.from({ length: 9 }).map((_, i) => (
              <mesh
                key={i}
                position={[0, -0.22 * (i + 1), 0]}
                material={cordBeadMat}
                castShadow
              >
                <sphereGeometry args={[0.028, 16, 16]} />
              </mesh>
            ))}

            {/* Interactive Pull-Tab Weighted Handle */}
            <group position={[0, -2.18, 0]}>
              {/* Chrome Top Ring */}
              <mesh position={[0, 0.07, 0]} material={cordChainMat}>
                <torusGeometry args={[0.048, 0.015, 12, 24]} />
              </mesh>

              {/* Turned Metal Barrel */}
              <mesh position={[0, 0, 0]} material={cordHandleMat} castShadow>
                <cylinderGeometry args={[0.052, 0.042, 0.18, 24]} />
              </mesh>

              {/* Chrome Bottom Bead */}
              <mesh position={[0, -0.1, 0]} material={cordBeadMat}>
                <sphereGeometry args={[0.046, 20, 20]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
