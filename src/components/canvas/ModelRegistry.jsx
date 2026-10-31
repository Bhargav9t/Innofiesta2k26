/* eslint-disable react-refresh/only-export-components */
/* oxlint-disable react/only-export-components */
import React, { Component, Suspense, useMemo, useRef, forwardRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// 1. MODEL_PATHS DICTIONARY (Real 3D GLB Models & Aliases)
// ---------------------------------------------------------------------------
export const MODEL_PATHS = {
  // Priority 1: Centerpiece Architecture & Master Lighting
  tree: '/models/tree.glb',
  coraline_house: '/models/coraline_house.glb',
  coralineHouse: '/models/coraline_house.glb',
  overhead_lamp: '/models/overhead_lamp.glb',
  overheadLamp: '/models/overhead_lamp.glb',

  // Priority 2 (Room 1 — Ground Floor Vault)
  room1: '/models/room1.glb',
  room1Vault: '/models/room1.glb',
  drafting_table: '/models/room1.glb',
  draftingTable: '/models/room1.glb',
  resource_crates: '/models/room1.glb',
  resourceCrates: '/models/room1.glb',
  vault_lantern: '/models/room1.glb',
  vaultLantern: '/models/room1.glb',

  // Priority 3 (Room 2 — Upper Attic Parlor)
  room2: '/models/room2.glb',
  room2Attic: '/models/room2.glb',
  debate_podium: '/models/room2.glb',
  debatePodium: '/models/room2.glb',
  speech_pages: '/models/room2.glb',
  speechPages: '/models/speech_pages.glb',
  attic_spotlight: '/models/room2.glb',
  atticSpotlight: '/models/room2.glb',

  // Priority 4 (Room 3 — Basement Bunker)
  room3: '/models/room3.glb',
  room3Bunker: '/models/room3.glb',
  control_console: '/models/room3.glb',
  controlConsole: '/models/room3.glb',
  clockwork_gears: '/models/room3.glb',
  clockworkGears: '/models/room3.glb',
  warning_beacon: '/models/room3.glb',
  warningBeacon: '/models/room3.glb',

  // Priority 5 (Perimeter Monopoly Board & Courtyard)
  lawn_stuff: '/models/lawn_stuff.glb',
  lawnStuff: '/models/lawn_stuff.glb',
  origami_turbine: '/models/lawn_stuff.glb',
  origamiTurbine: '/models/lawn_stuff.glb',
  gear_token: '/models/gear_token.glb',
  gearToken: '/models/gear_token.glb',
  clay_dice: '/models/clay_dice.glb',
  clayDice: '/models/clay_dice.glb',
};

// ---------------------------------------------------------------------------
// Grouped Priority Tiers for Asset Pipeline
// ---------------------------------------------------------------------------
export const MODEL_PRIORITIES = {
  priority1: {
    label: 'Centerpiece Architecture & Master Lighting',
    models: {
      tree: MODEL_PATHS.tree,
      coraline_house: MODEL_PATHS.coraline_house,
      overhead_lamp: MODEL_PATHS.overhead_lamp,
    },
  },
  priority2: {
    label: 'Room 1 — Ground Floor Vault (Innovation Monopoly)',
    models: {
      room1: MODEL_PATHS.room1,
    },
  },
  priority3: {
    label: 'Room 2 — Upper Attic Parlor (The Final Word)',
    models: {
      room2: MODEL_PATHS.room2,
    },
  },
  priority4: {
    label: 'Room 3 — Basement Bunker (Sim-Crash Safety Systems)',
    models: {
      room3: MODEL_PATHS.room3,
    },
  },
  priority5: {
    label: 'Perimeter Monopoly Board (Interactive Game Elements)',
    models: {
      lawn_stuff: MODEL_PATHS.lawn_stuff,
    },
  },
};

// ---------------------------------------------------------------------------
// 2. CORALINE STOP-MOTION MATERIALITY PIPELINE & PERFORMANCE ENHANCER
// ---------------------------------------------------------------------------
export function applyCoralineMateriality(root) {
  if (!root) return;

  root.traverse((node) => {
    if (node.isMesh) {
      // 1. Shadows and Frustum Culling (High Performance)
      node.castShadow = true;
      node.receiveShadow = true;
      node.frustumCulled = true;

      // 2. Stop-motion Coraline surface treatment
      if (node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];

        materials.forEach((mat) => {
          if (!mat) return;

          const nodeName = (node.name || '').toLowerCase();
          const matName = (mat.name || '').toLowerCase();
          const ident = `${nodeName} ${matName}`;

          // Texture filtering performance optimization
          if (mat.map) {
            mat.map.generateMipmaps = true;
            mat.map.minFilter = THREE.LinearMipmapLinearFilter;
          }

          // Check if material is emissive (bulbs, CRT monitors, lanterns, beacons)
          const hasEmissiveColor = mat.emissive && (
            mat.emissive.r > 0.02 ||
            mat.emissive.g > 0.02 ||
            mat.emissive.b > 0.02
          );
          const hasEmissiveIntensity = typeof mat.emissiveIntensity === 'number' && mat.emissiveIntensity > 0.05;
          const isLuminousIdent = /bulb|light|lamp|screen|crt|lantern|glow|emissive|neon|flame|fire|beacon|hazard|indicator|warning/.test(ident);

          if (hasEmissiveColor || hasEmissiveIntensity || isLuminousIdent) {
            // Preserve emissive glow for bulbs, screens, and lanterns
            if (mat.emissiveIntensity === undefined || mat.emissiveIntensity < 0.6) {
              mat.emissiveIntensity = 1.6;
            }
            if (!hasEmissiveColor && mat.color && isLuminousIdent) {
              mat.emissive = mat.color.clone();
            }
            if (mat.roughness !== undefined && mat.roughness < 0.25) {
              mat.roughness = 0.25;
            }
          } else {
            // Metallic vs organic matte
            const isMetallic = (typeof mat.metalness === 'number' && mat.metalness > 0.38) ||
              /metal|brass|iron|steel|copper|gold|bronze|gear|clockwork|chrome|coin|conduit|pipe|hinge|screw|rivet/.test(ident);

            mat.roughness = 0.88;
            mat.metalness = isMetallic ? 0.70 : 0.15;
          }

          mat.needsUpdate = true;
        });
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 3. REACT ERROR BOUNDARY FOR RESILIENT GLB LOADING
// ---------------------------------------------------------------------------
export class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.info(
      `[SafeGLBModel] GLB model at "${this.props.url}" unavailable. Rendering procedural fallback.`,
      error?.message || error
    );
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return typeof this.props.fallback === 'function'
        ? this.props.fallback(this.state.error)
        : (this.props.fallback ?? null);
    }
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// 4. INTERNAL GLB LOADER COMPONENT
// Clones scene graph once and applies frustum culling & materiality
// ---------------------------------------------------------------------------
const InternalGLBModel = forwardRef(function InternalGLBModel(
  {
    url,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    onMeshReady,
    ...restProps
  },
  ref
) {
  const { scene } = useGLTF(url);
  const internalRef = useRef();
  const activeRef = ref || internalRef;

  // Memoized scene graph with Coraline stop-motion materiality
  const processedScene = useMemo(() => {
    if (!scene) return null;

    const cloned = scene.clone(true);
    applyCoralineMateriality(cloned);

    if (typeof onMeshReady === 'function') {
      try {
        onMeshReady(cloned);
      } catch (err) {
        console.warn(`[SafeGLBModel] onMeshReady error for "${url}":`, err);
      }
    }

    return cloned;
  }, [scene, onMeshReady, url]);

  if (!processedScene) return null;

  return (
    <group
      ref={activeRef}
      position={position}
      rotation={rotation}
      scale={scale}
      {...restProps}
    >
      <primitive object={processedScene} />
    </group>
  );
});

// ---------------------------------------------------------------------------
// 5. SAFE GLB MODEL EXPORT
// ---------------------------------------------------------------------------
export const SafeGLBModel = forwardRef(function SafeGLBModel(
  {
    url,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    fallback = null,
    onMeshReady,
    onError,
    ...restProps
  },
  ref
) {
  return (
    <ModelErrorBoundary key={url} url={url} fallback={fallback} onError={onError}>
      <Suspense fallback={fallback}>
        <InternalGLBModel
          ref={ref}
          url={url}
          position={position}
          rotation={rotation}
          scale={scale}
          onMeshReady={onMeshReady}
          {...restProps}
        />
      </Suspense>
    </ModelErrorBoundary>
  );
});

// ---------------------------------------------------------------------------
// 6. PRELOAD HELPERS
// ---------------------------------------------------------------------------
export function preloadModel(url) {
  try {
    if (url && typeof url === 'string') {
      useGLTF.preload(url);
    }
  } catch {
    // Suppress preload errors
  }
}

export function preloadAllModels() {
  Object.values(MODEL_PATHS).forEach((path) => {
    preloadModel(path);
  });
}

export default SafeGLBModel;
