import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStage } from '../../context/StageContext';

// ---------------------------------------------------------------------------
// 5 NARRATIVE WAYPOINTS MAPPED ACROSS NORMALIZED SCROLL (0.0 to 1.0)
// Continuous camera journey physically through the rooms of the Monopoly house
// ---------------------------------------------------------------------------
const NARRATIVE_STOPS = [
  {
    // Stop 0: 0.00 - 0.15 (Hero Overview: Overhead angled view of Monopoly Board & House)
    t: 0.0,
    pos: new THREE.Vector3(0, 3.8, 9.5),
    target: new THREE.Vector3(0, 1.0, 0),
    isInterior: false,
    chapter: 0,
  },
  {
    // Stop 0 End Hold: 0.15 (Transition boundary from Hero to Perimeter Board Walk)
    t: 0.15,
    pos: new THREE.Vector3(0, 3.8, 9.5),
    target: new THREE.Vector3(0, 1.0, 0),
    isInterior: false,
    chapter: 0,
  },
  {
    // Stop 1: 0.15 - 0.35 (Perimeter Board Walk — tracking brass gear token towards archway)
    t: 0.35,
    pos: new THREE.Vector3(3.2, 1.2, 4.8),
    target: new THREE.Vector3(0, 0.8, 1.5),
    isInterior: false,
    chapter: 1,
  },
  {
    // Stop 2: 0.35 - 0.58 (Inside Ground Floor Room — Monopoly Resource Vault & Drafting Table)
    t: 0.55,
    pos: new THREE.Vector3(0, 1.1, 1.4),
    target: new THREE.Vector3(0, 1.1, -1.2),
    isInterior: true,
    chapter: 1,
  },
  {
    // Stop 3: 0.58 - 0.78 (Inside Upper Attic — The Final Word Debate Parlor & Podium)
    t: 0.75,
    pos: new THREE.Vector3(-0.6, 2.7, 1.2),
    target: new THREE.Vector3(0, 2.6, -1.0),
    isInterior: true,
    chapter: 2,
  },
  {
    // Stop 4: 0.78 - 0.90 (Inside Basement Lab — Sim-Crash Control Bunker & Clockwork Gears)
    t: 0.88,
    pos: new THREE.Vector3(0.6, -0.4, 1.6),
    target: new THREE.Vector3(0, -0.4, -1.2),
    isInterior: true,
    chapter: 3,
  },
  {
    // Stop 5: 0.90 - 1.00 (Pull-Back Theatrical Overview for Master Schedule & Footer)
    t: 1.0,
    pos: new THREE.Vector3(0, 4.5, 9.8),
    target: new THREE.Vector3(0, 0.8, 0),
    isInterior: false,
    chapter: 4,
  },
];

/**
 * Evaluates smooth piecewise Hermite / smoothstep interpolation across narrative waypoints.
 */
function evaluateNarrativeSpline(p, outPos, outTarget, outInterior) {
  const clampedP = Math.min(Math.max(p, 0), 1);

  // Find surrounding waypoint segment
  let i = 0;
  while (i < NARRATIVE_STOPS.length - 1 && NARRATIVE_STOPS[i + 1].t < clampedP) {
    i++;
  }

  const p0 = NARRATIVE_STOPS[i];
  const p1 = NARRATIVE_STOPS[Math.min(i + 1, NARRATIVE_STOPS.length - 1)];

  if (p1.t === p0.t) {
    outPos.copy(p0.pos);
    outTarget.copy(p0.target);
    outInterior.value = p0.isInterior;
    return;
  }

  const segmentProgress = (clampedP - p0.t) / (p1.t - p0.t);
  const eased = THREE.MathUtils.smoothstep(segmentProgress, 0, 1);

  outPos.lerpVectors(p0.pos, p1.pos, eased);
  outTarget.lerpVectors(p0.target, p1.target, eased);
  outInterior.value = eased > 0.5 ? p1.isInterior : p0.isInterior;
}

export default function CameraRig() {
  const { isCameraSettled, setActiveSection } = useStage();

  // Smoothing and interpolation state
  const progressRef = useRef(0);
  const lastReportedChapter = useRef(-1);

  const basePos = useRef(new THREE.Vector3(0, 3.8, 9.5));
  const baseTarget = useRef(new THREE.Vector3(0, 1.0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.0, 0));
  const interiorState = useRef({ value: false });

  useFrame((state, delta) => {
    // Only choreograph camera after the initial lamp pull-down finishes
    if (!isCameraSettled) return;

    // 1. Calculate normalized scroll progress (0.0 to 1.0)
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = scrollHeight > 0 ? Math.min(Math.max(scrollTop / scrollHeight, 0), 1) : 0;

    // Smoothly damp the progress value for continuous deceleration
    progressRef.current = THREE.MathUtils.damp(progressRef.current, rawProgress, 5.5, delta);

    // 2. Determine and sync active story chapter for HUD (0 to 4)
    let currentChapter = 0;
    if (progressRef.current < 0.20) {
      currentChapter = 0; // 1. The Board
    } else if (progressRef.current < 0.58) {
      currentChapter = 1; // 2. Monopoly Vault
    } else if (progressRef.current < 0.78) {
      currentChapter = 2; // 3. Attic Podium
    } else if (progressRef.current < 0.90) {
      currentChapter = 3; // 4. Crash Bunker
    } else {
      currentChapter = 4; // 5. Master Timeline
    }

    if (currentChapter !== lastReportedChapter.current) {
      lastReportedChapter.current = currentChapter;
      setActiveSection(currentChapter);
    }

    // 3. Interpolate along the 5 narrative waypoints physically through the rooms
    evaluateNarrativeSpline(
      progressRef.current,
      basePos.current,
      baseTarget.current,
      interiorState.current
    );

    // 4. Mouse Parallax (dampened when inside interior rooms to prevent wall clipping)
    const parallaxDampener = interiorState.current.value ? 0.12 : 0.35;
    const parallaxX = state.pointer.x * parallaxDampener;
    const parallaxY = state.pointer.y * (parallaxDampener * 0.65);

    const targetX = basePos.current.x + parallaxX;
    const targetY = basePos.current.y + parallaxY;
    const targetZ = basePos.current.z;

    // 5. Smoothly damp camera position towards target
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 5, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 5, delta);

    // 6. Smoothly damp lookAt target
    currentLookAt.current.x = THREE.MathUtils.damp(currentLookAt.current.x, baseTarget.current.x, 5, delta);
    currentLookAt.current.y = THREE.MathUtils.damp(currentLookAt.current.y, baseTarget.current.y, 5, delta);
    currentLookAt.current.z = THREE.MathUtils.damp(currentLookAt.current.z, baseTarget.current.z, 5, delta);

    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}
