import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStage } from '../../context/StageContext';

// ---------------------------------------------------------------------------
// 4 DIORAMA WAYPOINTS ACROSS NORMALIZED SCROLL (0.0 to 1.0)
// ---------------------------------------------------------------------------
const WAYPOINTS = [
  {
    t: 0.0, // Waypoint 0 (Hero / 0% scroll): Full front view of Monopoly Board & Cutaway House
    pos: new THREE.Vector3(0, 2.5, 9.2),
    target: new THREE.Vector3(0, 1.2, 0),
  },
  {
    t: 0.35, // Waypoint 1 (Event Tracks / 35% scroll): Dollies right to Room 1 Resource Vault & Turbines
    pos: new THREE.Vector3(3.2, 1.7, 6.0),
    target: new THREE.Vector3(0.5, 0.9, 0),
  },
  {
    t: 0.70, // Waypoint 2 (Schedule & Timeline / 70% scroll): Sweeps left to Room 2 Debate Parlor & Bunker
    pos: new THREE.Vector3(-3.0, 2.2, 5.8),
    target: new THREE.Vector3(-0.4, 1.3, 0),
  },
  {
    t: 1.0, // Waypoint 3 (Prizes & Footer / 100% scroll): High-angle theatrical overview of the Monopoly Board
    pos: new THREE.Vector3(0, 5.8, 10.2),
    target: new THREE.Vector3(0, 0.8, 0),
  },
];

/**
 * Interpolates camera position and lookAt across the 4 waypoints using smoothstep easing.
 */
function interpolateWaypoints(progress, outPos, outTarget) {
  const p = Math.min(Math.max(progress, 0), 1);

  if (p <= WAYPOINTS[1].t) {
    const alpha = (p - WAYPOINTS[0].t) / (WAYPOINTS[1].t - WAYPOINTS[0].t);
    const eased = THREE.MathUtils.smoothstep(alpha, 0, 1);
    outPos.lerpVectors(WAYPOINTS[0].pos, WAYPOINTS[1].pos, eased);
    outTarget.lerpVectors(WAYPOINTS[0].target, WAYPOINTS[1].target, eased);
  } else if (p <= WAYPOINTS[2].t) {
    const alpha = (p - WAYPOINTS[1].t) / (WAYPOINTS[2].t - WAYPOINTS[1].t);
    const eased = THREE.MathUtils.smoothstep(alpha, 0, 1);
    outPos.lerpVectors(WAYPOINTS[1].pos, WAYPOINTS[2].pos, eased);
    outTarget.lerpVectors(WAYPOINTS[1].target, WAYPOINTS[2].target, eased);
  } else {
    const alpha = (p - WAYPOINTS[2].t) / (WAYPOINTS[3].t - WAYPOINTS[2].t);
    const eased = THREE.MathUtils.smoothstep(alpha, 0, 1);
    outPos.lerpVectors(WAYPOINTS[2].pos, WAYPOINTS[3].pos, eased);
    outTarget.lerpVectors(WAYPOINTS[2].target, WAYPOINTS[3].target, eased);
  }
}

export default function CameraRig() {
  const { isCameraSettled } = useStage();

  // Progress smoothing ref
  const progressRef = useRef(0);

  // Temporary vectors for interpolation calculation
  const basePos = useRef(new THREE.Vector3(0, 2.2, 8.5));
  const baseTarget = useRef(new THREE.Vector3(0, 0.8, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0.8, 0));

  useFrame((state, delta) => {
    // Only choreograph camera after the initial lamp pull-down finishes
    if (!isCameraSettled) return;

    // 1. Calculate normalized scroll progress (0.0 to 1.0)
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = scrollHeight > 0 ? Math.min(Math.max(scrollTop / scrollHeight, 0), 1) : 0;

    // Smoothly damp the progress value for seamless deceleration
    progressRef.current = THREE.MathUtils.damp(progressRef.current, rawProgress, 6, delta);

    // 2. Interpolate base waypoint position and lookAt target
    interpolateWaypoints(progressRef.current, basePos.current, baseTarget.current);

    // 3. Mouse Parallax (subtle horizontal & vertical stereoscopic offset)
    const parallaxX = state.pointer.x * 0.4;
    const parallaxY = state.pointer.y * 0.25;

    const targetX = basePos.current.x + parallaxX;
    const targetY = basePos.current.y + parallaxY;
    const targetZ = basePos.current.z;

    // 4. Smoothly damp camera position towards target with parallax
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 5, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 5, delta);

    // 5. Smoothly damp lookAt target
    currentLookAt.current.x = THREE.MathUtils.damp(currentLookAt.current.x, baseTarget.current.x, 5, delta);
    currentLookAt.current.y = THREE.MathUtils.damp(currentLookAt.current.y, baseTarget.current.y, 5, delta);
    currentLookAt.current.z = THREE.MathUtils.damp(currentLookAt.current.z, baseTarget.current.z, 5, delta);

    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}

