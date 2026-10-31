import React, { useRef, useMemo, Component, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Error Boundary to catch missing or malformed GLB models safely
// ---------------------------------------------------------------------------
class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, _errorInfo) {
    console.info('Tree GLB loader caught exception, using procedural fallback:', error?.message || error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// Procedural Fallback: Sculpted Clay Twisted Trunk & Icosahedron Canopy Pods
// Geometries & materials are memoized with useMemo so 12 FPS stop-motion
// animation does not trigger React re-renders.
// ---------------------------------------------------------------------------
export function ProceduralTree({ isLampOn = true }) {
  const groupRef = useRef();
  const podsGroupRef = useRef();

  // Procedural twisted clay trunk segments definition
  const trunkSegments = useMemo(() => [
    { pos: [0, 0.45, 0], scale: [0.38, 0.9, 0.38], rot: [0, 0, 0.05] },
    { pos: [0.06, 1.2, 0.02], scale: [0.3, 0.85, 0.3], rot: [0.08, 0.4, -0.1] },
    { pos: [0.12, 1.9, -0.05], scale: [0.24, 0.75, 0.24], rot: [-0.06, 0.8, 0.12] },
    // Main angled branches
    { pos: [-0.35, 2.3, 0.25], scale: [0.16, 0.9, 0.16], rot: [-0.4, 0.3, -0.75] },
    { pos: [0.45, 2.25, -0.2], scale: [0.17, 0.95, 0.17], rot: [0.3, -0.5, 0.8] },
    { pos: [0.05, 2.5, 0.45], scale: [0.15, 0.85, 0.15], rot: [0.75, 0.2, 0.15] },
    { pos: [-0.1, 2.65, -0.4], scale: [0.14, 0.8, 0.14], rot: [-0.7, -0.4, -0.2] },
    // Secondary twigs
    { pos: [-0.75, 2.7, 0.35], scale: [0.1, 0.6, 0.1], rot: [-0.2, 0.5, -0.6] },
    { pos: [0.85, 2.65, -0.3], scale: [0.11, 0.65, 0.11], rot: [0.4, -0.3, 0.7] },
  ], []);

  // Canopy pods definition
  const canopyPods = useMemo(() => [
    { pos: [0, 3.1, 0], radius: 0.7, detail: 1, color: '#48A842', swayPhase: 0 },
    { pos: [0.15, 3.35, 0.1], radius: 0.52, detail: 1, color: '#C2410C', swayPhase: 1 },
    { pos: [-0.1, 3.4, -0.15], radius: 0.46, detail: 1, color: '#EA580C', swayPhase: 2 },
    { pos: [-0.85, 2.7, 0.4], radius: 0.58, detail: 1, color: '#C2410C', swayPhase: 3 },
    { pos: [-1.15, 2.9, 0.3], radius: 0.44, detail: 1, color: '#EA580C', swayPhase: 4 },
    { pos: [-0.65, 2.95, 0.65], radius: 0.4, detail: 1, color: '#48A842', swayPhase: 5 },
    { pos: [0.95, 2.65, -0.35], radius: 0.6, detail: 1, color: '#48A842', swayPhase: 6 },
    { pos: [1.25, 2.85, -0.25], radius: 0.45, detail: 1, color: '#EA580C', swayPhase: 7 },
    { pos: [0.8, 3.0, -0.6], radius: 0.42, detail: 1, color: '#C2410C', swayPhase: 8 },
    { pos: [0.1, 2.7, 0.75], radius: 0.52, detail: 1, color: '#48A842', swayPhase: 9 },
    { pos: [0.25, 2.95, 0.95], radius: 0.38, detail: 1, color: '#C2410C', swayPhase: 10 },
    { pos: [-0.15, 2.8, -0.65], radius: 0.54, detail: 1, color: '#C2410C', swayPhase: 11 },
    { pos: [-0.3, 3.05, -0.85], radius: 0.4, detail: 1, color: '#EA580C', swayPhase: 12 },
  ], []);

  // Memoized Shared Geometries
  const trunkGeometry = useMemo(() => new THREE.CylinderGeometry(0.85, 1.15, 1, 8), []);
  const podGeometries = useMemo(() => {
    return canopyPods.map((p) => new THREE.IcosahedronGeometry(p.radius, p.detail));
  }, [canopyPods]);

  // Memoized Shared Materials
  const trunkMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1E2024',
    roughness: 0.88,
    metalness: 0.12,
    flatShading: true,
  }), []);

  const materials = useMemo(() => ({
    '#48A842': new THREE.MeshStandardMaterial({ color: '#48A842', roughness: 0.88, metalness: 0.08, flatShading: true }),
    '#C2410C': new THREE.MeshStandardMaterial({ color: '#C2410C', roughness: 0.88, metalness: 0.08, flatShading: true }),
    '#EA580C': new THREE.MeshStandardMaterial({ color: '#EA580C', roughness: 0.88, metalness: 0.08, flatShading: true }),
  }), []);

  // Direct 12 FPS stop-motion animation via WebGL refs — NO React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;

    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(steppedTime * 2.0) * 0.025;
    }

    if (podsGroupRef.current) {
      podsGroupRef.current.children.forEach((mesh, i) => {
        const pod = canopyPods[i];
        if (mesh && pod) {
          const podSway = Math.sin(steppedTime * 2.5 + pod.swayPhase) * 0.03;
          mesh.position.x = pod.pos[0] + podSway;
          mesh.position.y = pod.pos[1] + Math.cos(steppedTime * 2.0 + pod.swayPhase) * 0.02;
          mesh.position.z = pod.pos[2];
          mesh.rotation.x = podSway * 2;
          mesh.rotation.z = podSway;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Twisted Sculpted Clay Trunk */}
      {trunkSegments.map((seg, i) => (
        <mesh
          key={`trunk-${i}`}
          position={seg.pos}
          rotation={seg.rot}
          scale={seg.scale}
          geometry={trunkGeometry}
          material={trunkMaterial}
          castShadow
          receiveShadow
        />
      ))}

      {/* Clustered Clay/Origami Icosahedron Canopy Pods */}
      <group ref={podsGroupRef}>
        {canopyPods.map((pod, i) => (
          <mesh
            key={`pod-${i}`}
            position={pod.pos}
            geometry={podGeometries[i]}
            material={materials[pod.color]}
            castShadow
            receiveShadow
          />
        ))}
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// GLTF Model Component (loads /models/tree.glb or falls back)
// ---------------------------------------------------------------------------
function GLBTreeModel({ isLampOn = true }) {
  const { scene } = useGLTF('/models/tree.glb');
  const groupRef = useRef();

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        if (node.material) {
          node.material.roughness = 0.88;
          node.material.flatShading = true;
        }
      }
    });
    return c;
  }, [scene]);

  // Stop-motion sway via useFrame — zero React re-renders!
  useFrame(({ clock }) => {
    if (!isLampOn || !groupRef.current) return;
    const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;
    groupRef.current.rotation.z = Math.sin(steppedTime * 1.8) * 0.02;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <primitive object={cloned} scale={[1, 1, 1]} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Main Centerpiece Loader with ErrorBoundary & Procedural Fallback
// ---------------------------------------------------------------------------
export default function TreeOfInnovation({ isLampOn = true, forceProcedural = false }) {
  const fallback = useMemo(() => <ProceduralTree isLampOn={isLampOn} />, [isLampOn]);

  if (forceProcedural) {
    return fallback;
  }

  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBTreeModel isLampOn={isLampOn} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
