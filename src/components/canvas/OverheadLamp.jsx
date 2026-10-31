import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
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

  // Camera lookAt target vector
  const lookTargetRef = useRef(new THREE.Vector3(0, 7, 0));
  const hasAnimatedRef = useRef(false);

  // Initialize camera position when lamp is not on
  useEffect(() => {
    if (!isLampOn) {
      camera.position.set(0, 8, 9);
      lookTargetRef.current.set(0, 7, 0);
      camera.lookAt(0, 7, 0);
      setIsCameraSettled(false);
      hasAnimatedRef.current = false;
    }
  }, [isLampOn, camera, setIsCameraSettled]);

  // Trigger cord pull & GSAP camera pan
  const triggerPull = () => {
    if (isLampOn) return; // already active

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

    // Turn on the lamp
    setIsLampOn(true);

    // GSAP Camera Transition from [0, 8, 9] looking at [0, 7, 0]
    // down to Hero diorama framing at [0, 2.2, 8.5] looking at [0, 0.8, 0] over 2.2s (power3.inOut)
    hasAnimatedRef.current = true;
    const camTl = gsap.timeline({
      onComplete: () => {
        setIsCameraSettled(true);
      },
    });

    camTl.to(camera.position, {
      x: 0,
      y: 2.2,
      z: 8.5,
      duration: 2.2,
      ease: 'power3.inOut',
    });

    camTl.to(
      lookTargetRef.current,
      {
        x: 0,
        y: 0.8,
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
      // If pulled past threshold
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
      // Snap back if released before threshold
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

  return (
    <group position={[0, 7.5, 0]}>
      {/* Upper Ceiling Suspension Cord */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 3.6, 12]} />
        <meshStandardMaterial color="#121316" roughness={0.9} metalness={0.8} />
      </mesh>

      {/* Brass Socket Assembly */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.35, 24]} />
        <meshStandardMaterial
          color="#D97706"
          roughness={0.35}
          metalness={0.75}
        />
      </mesh>

      {/* Weathered Dark-Iron Cone Shade:
          ConeGeometry open-ended with dark charcoal metallic outside,
          and warm reflective copper inside */}
      <group position={[0, 0.15, 0]}>
        {/* Exterior: Dark charcoal metallic */}
        <mesh>
          <coneGeometry args={[1.1, 0.8, 36, 1, true]} />
          <meshStandardMaterial
            color="#121316"
            roughness={0.45}
            metalness={0.85}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Interior: Warm reflective copper */}
        <mesh>
          <coneGeometry args={[1.09, 0.79, 36, 1, true]} />
          <meshStandardMaterial
            color="#C2410C"
            roughness={0.25}
            metalness={0.9}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Shade rim trim */}
        <mesh position={[0, -0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.02, 12, 36]} />
          <meshStandardMaterial color="#D97706" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Glass Bulb & Filament Mesh */}
      <group position={[0, -0.15, 0]}>
        {/* Glass envelope */}
        <mesh>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshPhysicalMaterial
            color={isLampOn ? '#F4F1EA' : '#A1A1AA'}
            transmission={0.85}
            opacity={0.7}
            transparent
            roughness={0.1}
            ior={1.45}
          />
        </mesh>

        {/* Emissive Tungsten Filament Mesh */}
        <mesh>
          <torusGeometry args={[0.07, 0.018, 12, 24]} />
          <meshBasicMaterial
            color={isLampOn ? '#EA580C' : '#3A1A0A'}
          />
        </mesh>

        {/* Filament Core Spark */}
        {isLampOn && (
          <pointLight
            color="#EA580C"
            intensity={12}
            distance={4}
            decay={2}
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

      {/* Volumetric SpotLight & Light Cone Beam when Lamp is ON */}
      {isLampOn && (
        <>
          <spotLight
            ref={spotLightRef}
            position={[0, -0.15, 0]}
            color="#EA580C"
            intensity={80}
            angle={0.65}
            penumbra={0.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          {/* Secondary warm lantern gold ambient bounce */}
          <pointLight
            position={[0, -0.2, 0]}
            color="#D97706"
            intensity={15}
            distance={8}
            decay={1.8}
          />

          {/* Subtle semi-transparent light-cone mesh beam:
              ConeGeometry / open-ended cylinder with additive blending and opacity={0.07} */}
          <mesh position={[0, -3.75, 0]}>
            <cylinderGeometry args={[0.25, 4.8, 7.5, 32, 1, true]} />
            <meshBasicMaterial
              color="#EA580C"
              transparent
              opacity={0.07}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      {/* Vertical Beaded Pull-Cord hanging from socket side */}
      <group
        ref={cordGroupRef}
        position={[0.68, 0.45, 0]}
      >
        {/* Vertical thin chain line */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.007, 0.007, 1.8, 8]} />
          <meshStandardMaterial
            color="#D97706"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {/* Small spheres along the cord creating beaded chain */}
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={i} position={[0, -0.25 * (i + 1), 0]}>
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshStandardMaterial
              color="#EA580C"
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Interactive Pull-Tab Handle at bottom */}
        <group
          position={[0, -1.95, 0]}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleClick}
          className="cursor-grab active:cursor-grabbing"
        >
          {/* Brass Collar Ring */}
          <mesh position={[0, 0.06, 0]}>
            <torusGeometry args={[0.038, 0.012, 10, 20]} />
            <meshStandardMaterial
              color="#D97706"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>

          {/* Weighted Handle Barrel */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.035, 0.16, 16]} />
            <meshStandardMaterial
              color={isLampOn ? '#EA580C' : '#C2410C'}
              metalness={0.6}
              roughness={0.35}
              emissive={isLampOn ? '#EA580C' : '#000000'}
              emissiveIntensity={isLampOn ? 0.4 : 0}
            />
          </mesh>

          {/* Handle bottom bead */}
          <mesh position={[0, -0.09, 0]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial
              color="#D97706"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>

          {/* Floating 3D HTML prompt next to cord handle when lamp is off */}
          {!isLampOn && (
            <Html
              position={[0.35, 0, 0]}
              distanceFactor={8}
              center={false}
              className="pointer-events-none select-none"
            >
              <div className="diorama-card !p-2 !px-3 flex items-center gap-2.5 whitespace-nowrap bg-[#27272A]/95 border border-[#EA580C]/50 shadow-[4px_4px_0px_#0D0E11] text-[#F4F1EA]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] animate-ping" />
                <span className="font-mono text-xs tracking-wider uppercase font-semibold">
                  Pull Cord to Power On
                </span>
              </div>
            </Html>
          )}
        </group>
      </group>
    </group>
  );
}
