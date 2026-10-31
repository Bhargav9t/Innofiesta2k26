import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html } from '@react-three/drei';
import OverheadLamp from './OverheadLamp';
import MonopolyHouseDiorama from './MonopolyHouseDiorama';
import CameraRig from './CameraRig';
import { useStage } from '../../context/StageContext';

function CanvasLoader() {
  return (
    <Html center>
      <div className="diorama-card !p-3 flex items-center gap-3 whitespace-nowrap text-[#F4F1EA] font-mono text-xs border border-[#C2410C]/40 bg-[#121316]">
        <div className="w-3.5 h-3.5 rounded-full border-2 border-t-[#EA580C] border-r-transparent animate-spin" />
        <span>Fabricating 12 FPS Monopoly House Diorama...</span>
      </div>
    </Html>
  );
}

export default function StageCanvas({ forceProcedural = false }) {
  const { isLampOn } = useStage();

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0 bg-[#0D0E11] overflow-hidden">
      <Canvas
        shadows
        camera={{ position: [0, 8, 9], fov: 42 }}
        gl={{ antialias: true, alpha: false }}
        className="w-full h-full"
      >
        {/* Deep Soundstage Void Background */}
        <color attach="background" args={['#0D0E11']} />

        {/* Exponential Atmospheric Depth Fog */}
        <fogExp2 attach="fog" args={['#0D0E11', 0.038]} />

        {/* Studio Ambient Light:
            Subtle baseline illumination so metallic silhouettes stand out in the dark soundstage */}
        <ambientLight
          intensity={isLampOn ? 0.35 : 0.15}
          color="#F4F1EA"
        />

        {/* Studio Rafter Rim Backlight:
            Backlights the hanging cone shade, brass socket, and suspension cable against the void */}
        <directionalLight
          position={[0, 12, -4]}
          intensity={isLampOn ? 1.2 : 2.4}
          color="#F4F1EA"
        />

        {/* Studio Front Key/Fill Light:
            Illuminates the front geometry of the cone shade, brass socket, and beaded pull-cord */}
        <directionalLight
          position={[0, 7.5, 8.5]}
          intensity={isLampOn ? 0.6 : 1.4}
          color="#F4F1EA"
        />

        {/* Hanging Cone Lightbulb Assembly & Interactive Pull Cord at [0, 7.5, 0] */}
        <OverheadLamp />

        {/* MonopolyHouseDiorama positioned at [0, 0, 0] directly under the cone spotlight */}
        <Suspense fallback={<CanvasLoader />}>
          <MonopolyHouseDiorama forceProcedural={forceProcedural} />
        </Suspense>

        {/* Ground Contact Shadow under the 10x10 Monopoly Board */}
        <ContactShadows
          position={[0, -0.16, 0]}
          opacity={isLampOn ? 0.85 : 0.2}
          scale={11.0}
          blur={1.8}
          far={4.0}
          color="#0D0E11"
        />

        {/* Camera Choreography Rig (Scroll Waypoints & Mouse Parallax) */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
