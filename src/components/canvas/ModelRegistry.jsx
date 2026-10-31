/* eslint-disable react-refresh/only-export-components */
/* oxlint-disable react/only-export-components */
import React, { Component, Suspense, useMemo, useRef, forwardRef } from 'react';
import { useGLTF, Clone } from '@react-three/drei';

// ---------------------------------------------------------------------------
// 1. MODEL_PATHS DICTIONARY (15 Target GLB Models Across 5 Priority Tiers)
// ---------------------------------------------------------------------------
export const MODEL_PATHS = {
  // Priority 1: Centerpiece Architecture & Master Lighting
  tree: '/models/tree.glb',
  coraline_house: '/models/coraline_house.glb',
  coralineHouse: '/models/coraline_house.glb',
  overhead_lamp: '/models/overhead_lamp.glb',
  overheadLamp: '/models/overhead_lamp.glb',

  // Priority 2 (Room 1 — Ground Floor Vault)
  drafting_table: '/models/drafting_table.glb',
  draftingTable: '/models/drafting_table.glb',
  resource_crates: '/models/resource_crates.glb',
  resourceCrates: '/models/resource_crates.glb',
  vault_lantern: '/models/vault_lantern.glb',
  vaultLantern: '/models/vault_lantern.glb',

  // Priority 3 (Room 2 — Upper Attic Parlor)
  debate_podium: '/models/debate_podium.glb',
  debatePodium: '/models/debate_podium.glb',
  speech_pages: '/models/speech_pages.glb',
  speechPages: '/models/speech_pages.glb',
  attic_spotlight: '/models/attic_spotlight.glb',
  atticSpotlight: '/models/attic_spotlight.glb',

  // Priority 4 (Room 3 — Basement Bunker)
  control_console: '/models/control_console.glb',
  controlConsole: '/models/control_console.glb',
  clockwork_gears: '/models/clockwork_gears.glb',
  clockworkGears: '/models/clockwork_gears.glb',
  warning_beacon: '/models/warning_beacon.glb',
  warningBeacon: '/models/warning_beacon.glb',

  // Priority 5 (Perimeter Monopoly Board)
  gear_token: '/models/gear_token.glb',
  gearToken: '/models/gear_token.glb',
  clay_dice: '/models/clay_dice.glb',
  clayDice: '/models/clay_dice.glb',
  origami_turbine: '/models/origami_turbine.glb',
  origamiTurbine: '/models/origami_turbine.glb',
};

// ---------------------------------------------------------------------------
// Grouped Priority Tiers for Pipeline Orchestration & Asset Management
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
      drafting_table: MODEL_PATHS.drafting_table,
      resource_crates: MODEL_PATHS.resource_crates,
      vault_lantern: MODEL_PATHS.vault_lantern,
    },
  },
  priority3: {
    label: 'Room 2 — Upper Attic Parlor (The Final Word)',
    models: {
      debate_podium: MODEL_PATHS.debate_podium,
      speech_pages: MODEL_PATHS.speech_pages,
      attic_spotlight: MODEL_PATHS.attic_spotlight,
    },
  },
  priority4: {
    label: 'Room 3 — Basement Bunker (Sim-Crash Safety Systems)',
    models: {
      control_console: MODEL_PATHS.control_console,
      clockwork_gears: MODEL_PATHS.clockwork_gears,
      warning_beacon: MODEL_PATHS.warning_beacon,
    },
  },
  priority5: {
    label: 'Perimeter Monopoly Board (Interactive Game Elements)',
    models: {
      gear_token: MODEL_PATHS.gear_token,
      clay_dice: MODEL_PATHS.clay_dice,
      origami_turbine: MODEL_PATHS.origami_turbine,
    },
  },
};

// ---------------------------------------------------------------------------
// 2. CORALINE STOP-MOTION MATERIALITY PIPELINE
// Enforces tactile matte surface properties:
// - castShadow & receiveShadow on every mesh
// - roughness: 0.88, metalness: 0.15 for clay / wood / parchment
// - roughness: 0.88, metalness: 0.70 for brass / iron / gears
// - Preserves emissive materials on bulbs, CRT screens, lanterns, and warning beacons
// ---------------------------------------------------------------------------
export function applyCoralineMateriality(root) {
  if (!root) return;

  root.traverse((node) => {
    if (node.isMesh) {
      // 1. Enable shadows across all meshes
      node.castShadow = true;
      node.receiveShadow = true;

      // 2. Stop-motion Coraline surface treatment
      if (node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];

        materials.forEach((mat) => {
          if (!mat) return;

          const nodeName = (node.name || '').toLowerCase();
          const matName = (mat.name || '').toLowerCase();
          const ident = `${nodeName} ${matName}`;

          // Check if material is emissive (bulbs, CRT monitors, lanterns, beacons)
          const hasEmissiveColor = mat.emissive && (
            mat.emissive.r > 0.02 ||
            mat.emissive.g > 0.02 ||
            mat.emissive.b > 0.02
          );
          const hasEmissiveIntensity = typeof mat.emissiveIntensity === 'number' && mat.emissiveIntensity > 0.05;
          const isLuminousIdent = /bulb|light|lamp|screen|crt|lantern|glow|emissive|neon|flame|fire|beacon|hazard|indicator|warning/.test(ident);

          if (hasEmissiveColor || hasEmissiveIntensity || isLuminousIdent) {
            // Preserve and amplify emissive glow for bulbs, screens, and lanterns
            if (mat.emissiveIntensity === undefined || mat.emissiveIntensity < 0.6) {
              mat.emissiveIntensity = 1.6;
            }
            if (!hasEmissiveColor && mat.color && isLuminousIdent) {
              mat.emissive = mat.color.clone();
            }
            // Keep surface tactile and avoid harsh plastic gloss
            if (mat.roughness !== undefined && mat.roughness < 0.25) {
              mat.roughness = 0.25;
            }
          } else {
            // Determine whether metallic (brass, iron, steel, bronze, gears) or organic (clay, timber, paper)
            const isMetallic = (typeof mat.metalness === 'number' && mat.metalness > 0.38) ||
              /metal|brass|iron|steel|copper|gold|bronze|gear|clockwork|chrome|coin|conduit|pipe|hinge|screw|rivet/.test(ident);

            // Enforce tactile matte Coraline stop-motion aesthetic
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
// Catches 404 / parsing exceptions when a GLB model is missing, safely rendering fallback.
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
      `[SafeGLBModel] GLB model at "${this.props.url}" unavailable or failed to load. Rendering procedural fallback.`,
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
// 4. INTERNAL GLB LOADER COMPONENT (Calls useGLTF & Clone)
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

  // Clone scene and apply Coraline stop-motion materiality
  const processedScene = useMemo(() => {
    if (!scene) return null;

    // Deep clone scene hierarchy so multiple instances remain independent
    const cloned = scene.clone(true);
    applyCoralineMateriality(cloned);

    // Optional user callback to traverse and tag specific child meshes or bones
    if (typeof onMeshReady === 'function') {
      try {
        onMeshReady(cloned);
      } catch (err) {
        console.warn(`[SafeGLBModel] onMeshReady callback threw an error for "${url}":`, err);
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
      <Clone object={processedScene} castShadow receiveShadow />
    </group>
  );
});

// ---------------------------------------------------------------------------
// 5. SAFE GLB MODEL EXPORT
// Wraps Error Boundary and Suspense to gracefully fall back to procedural
// geometry if the GLB file has not yet been placed in public/models/.
// Passing key={url} to ModelErrorBoundary automatically resets error state if url changes.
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
    // Suppress preload errors for models that are pending generation
  }
}

export function preloadAllModels() {
  Object.values(MODEL_PATHS).forEach((path) => {
    preloadModel(path);
  });
}

export default SafeGLBModel;
