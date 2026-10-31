import React, { useRef, useEffect, useMemo } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { useStage } from '../../context/StageContext';

export default function OverheadLamp() {
  const { isLampOn, setIsLampOn, isCameraSettled, setIsCameraSettled } = useStage();
  const { camera } = useThree();

  const cordGroupRef = useRef();
  const spotLightRef = useRef();
  const spotTargetRef = useRef();
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const currentDragYRef = useRef(0);

  // Connect spotlight to target object
  useEffect(() => {
    if (spotLightRef.current && spotTargetRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
    }
  }, [isLampOn]);

  // Camera lookAt target vector (centered on the hanging monochrome lamp)
  const lookTargetRef = useRef(new THREE.Vector3(0, 6.8, 0));
  const hasAnimatedRef = useRef(false);

  // Initialize camera position based on lamp state
  useEffect(() => {
    if (!isLampOn) {
      camera.position.set(0, 8, 9);
      lookTargetRef.current.set(0, 6.8, 0);
      camera.lookAt(0, 6.8, 0);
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

    // Cord stretch and snap-back with stepped spring recoil
    if (cordGroupRef.current) {
      const tl = gsap.timeline();
      tl.to(cordGroupRef.current.position, {
        y: -0.45,
        duration: 0.15,
        ease: 'power2.in',
      }).to(cordGroupRef.current.position, {
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1.4, 0.35)',
      });
    }

    // Turn on the lamp (transitions from black & white into warm Coraline amber)
    setIsLampOn(true);

    // GSAP Camera Transition from [0, 8, 9] looking at [0, 6.8, 0]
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
      currentDragYRef.current = Math.min(deltaY * 0.005, 0.5);
      if (cordGroupRef.current) {
        cordGroupRef.current.position.y = -currentDragYRef.current;
      }
      if (deltaY > 35) {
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
          y: 0,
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

  // Keep camera facing lookTargetRef during the initial lamp pull-down transition
  useFrame(() => {
    if (!isCameraSettled) {
      camera.lookAt(lookTargetRef.current);
    }
  });

  // ---------------------------------------------------------------------------
  // MEMOIZED MATERIALS FOR MAXIMUM SPECULAR REFLECTIONS & PERFORMANCE
  // Pure Black & White (Monochrome) when !isLampOn
  // ---------------------------------------------------------------------------
  const socketMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#94A3B8',
    metalness: 0.95,
    roughness: 0.18,
  }), [isLampOn]);

  const shadeExteriorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#27272A' : '#141416',
    metalness: 0.88,
    roughness: 0.22,
    side: THREE.FrontSide,
  }), [isLampOn]);

  const shadeInteriorReflectorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#C2410C' : '#E2E8F0',
    metalness: 0.98,
    roughness: 0.06,
    side: THREE.BackSide,
  }), [isLampOn]);

  const shadeRimMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.08,
  }), [isLampOn]);

  const bulbGlassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: isLampOn ? '#F4F1EA' : '#FFFFFF',
    transmission: 0.94,
    opacity: 0.88,
    transparent: true,
    roughness: 0.03,
    ior: 1.52,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  }), [isLampOn]);

  const filamentColdMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#64748B',
    metalness: 0.9,
    roughness: 0.2,
  }), []);

  const filamentHotMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#EA580C',
  }), []);

  const cordChainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#D97706' : '#E2E8F0',
    metalness: 0.95,
    roughness: 0.15,
  }), [isLampOn]);

  const cordBeadMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#EA580C' : '#F8FAFC',
    metalness: 0.98,
    roughness: 0.08,
  }), [isLampOn]);

  const cordHandleMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: isLampOn ? '#EA580C' : '#CBD5E1',
    metalness: 0.9,
    roughness: 0.18,
    emissive: isLampOn ? '#EA580C' : '#000000',
    emissiveIntensity: isLampOn ? 0.6 : 0,
  }), [isLampOn]);

  return (
    <group position={[0, 7.5, 0]}>
      {/* Invisible Expanded Interaction Hitbox to make clicking effortless */}
      {!isLampOn && (
        <mesh
          position={[0, -0.6, 0]}
          onClick={handleClick}
          visible={false}
        >
          <cylinderGeometry args={[2.0, 2.0, 3.5, 16]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      )}

      {/* Upper Ceiling Suspension Rod into the void */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 4.4, 16]} />
        <meshStandardMaterial
          color="#1E2024"
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Turned Metal Socket Assembly (High Specular Reflections) */}
      <mesh
        position={[0, 0.55, 0]}
        castShadow
        material={socketMat}
        onClick={handleClick}
      >
        <cylinderGeometry args={[0.2, 0.24, 0.38, 32]} />
      </mesh>

      {/* Industrial Cone Shade with Deep Mirrors & Reflections */}
      <group position={[0, 0.15, 0]}>
        {/* Exterior: Matte Charcoal / Gunmetal */}
        <mesh
          castShadow
          receiveShadow
          material={shadeExteriorMat}
          onClick={handleClick}
        >
          <coneGeometry args={[1.15, 0.82, 48, 1, true]} />
        </mesh>

        {/* Interior: Polished Silver Chrome Reflector (Monochrome before on) */}
        <mesh
          receiveShadow
          material={shadeInteriorReflectorMat}
          onClick={handleClick}
        >
          <coneGeometry args={[1.14, 0.81, 48, 1, true]} />
        </mesh>

        {/* Polished Chrome Lip Ring around the bottom of the cone */}
        <mesh
          position={[0, -0.41, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={shadeRimMat}
        >
          <torusGeometry args={[1.15, 0.024, 16, 48]} />
        </mesh>
      </group>

      {/* Glass Bulb & Filament Envelope */}
      <group position={[0, -0.15, 0]} onClick={handleClick}>
        {/* Transparent Optical Glass Envelope with Specular Glints */}
        <mesh material={bulbGlassMat}>
          <sphereGeometry args={[0.22, 32, 32]} />
        </mesh>

        {/* Tungsten Filament (Cold metallic steel when off, blazing orange when on) */}
        <mesh material={isLampOn ? filamentHotMat : filamentColdMat}>
          <torusGeometry args={[0.07, 0.018, 16, 32]} />
        </mesh>

        {/* Active Filament Core Light (Strictly 0 when off to maintain pure monochrome void) */}
        {isLampOn && (
          <pointLight
            color="#EA580C"
            intensity={35}
            distance={7}
            decay={1.8}
          />
        )}
      </group>

      {/* Target object for Spotlight in world space at [0, 0, 0] */}
      <mesh
        ref={spotTargetRef}
        position={[0, -7.5, 0]}
        visible={false}
      >
        <boxGeometry args={[0.1, 0.1, 0.1]} />
      </mesh>

      {/* Volumetric SpotLight & Light Cone Beam ONLY when Lamp is ON */}
      {isLampOn && (
        <>
          <spotLight
            ref={spotLightRef}
            position={[0, -0.15, 0]}
            color="#EA580C"
            intensity={90}
            angle={0.65}
            penumbra={0.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          <pointLight
            position={[0, -0.2, 0]}
            color="#D97706"
            intensity={20}
            distance={8}
            decay={1.8}
          />

          {/* Semi-transparent volumetric cone beam */}
          <mesh position={[0, -3.75, 0]}>
            <cylinderGeometry args={[0.25, 4.8, 7.5, 32, 1, true]} />
            <meshBasicMaterial
              color="#EA580C"
              transparent
              opacity={0.08}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      {/* Vertical Beaded Chrome Pull-Cord (Completely Monochrome & Reflective) */}
      <group
        ref={cordGroupRef}
        position={[0.72, 0.45, 0]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClick={handleClick}
        className="cursor-pointer"
      >
        {/* Chrome suspension chain line */}
        <mesh position={[0, -0.9, 0]} material={cordChainMat} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 1.8, 8]} />
        </mesh>

        {/* Polished Chrome Ball-Chain Spheres */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={i}
            position={[0, -0.22 * (i + 1), 0]}
            material={cordBeadMat}
            castShadow
          >
            <sphereGeometry args={[0.026, 16, 16]} />
          </mesh>
        ))}

        {/* Interactive Pull-Tab Weighted Handle */}
        <group position={[0, -1.98, 0]}>
          {/* Chrome Top Ring */}
          <mesh position={[0, 0.06, 0]} material={cordChainMat}>
            <torusGeometry args={[0.042, 0.014, 12, 24]} />
          </mesh>

          {/* Turned Metal Barrel */}
          <mesh position={[0, 0, 0]} material={cordHandleMat} castShadow>
            <cylinderGeometry args={[0.048, 0.038, 0.16, 24]} />
          </mesh>

          {/* Chrome Bottom Bead */}
          <mesh position={[0, -0.09, 0]} material={cordBeadMat}>
            <sphereGeometry args={[0.042, 20, 20]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
