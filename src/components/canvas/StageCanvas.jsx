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

export default function StageCanvas() {
  const { isLampOn } = useStage();

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0 bg-[#050505] overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 7.6, 7.8], fov: 42 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        className="w-full h-full"
      >
        {/* Pure Soundstage Void Background (Pure monochrome black when off) */}
        <color attach="background" args={[isLampOn ? '#0D0E11' : '#050505']} />

        {/* Depth Fog (Pure black fog when off) */}
        <fogExp2 attach="fog" args={[isLampOn ? '#0D0E11' : '#000000', isLampOn ? 0.038 : 0.05]} />

        {/* Studio Ambient Light: Pure white when off to keep chrome/glass reflections crisp */}
        <ambientLight
          intensity={isLampOn ? 0.35 : 0.18}
          color={isLampOn ? '#F4F1EA' : '#FFFFFF'}
        />

        {/* Top/Back Rim Backlight (Carves out the ceiling mount, cable & shade against the black void) */}
        <directionalLight
          position={[0, 13.5, -3.5]}
          intensity={isLampOn ? 1.2 : 3.8}
          color={isLampOn ? '#F4F1EA' : '#FFFFFF'}
        />

        {/* Left Studio Glint Light (Produces sharp specular shine along chrome rim and glass envelope) */}
        <directionalLight
          position={[-4.5, 9.5, 3.5]}
          intensity={isLampOn ? 0.4 : 2.8}
          color={isLampOn ? '#F4F1EA' : '#FFFFFF'}
        />

        {/* Right Studio Glint Light (Illuminates the cantilever arm & beaded pull chain) */}
        <directionalLight
          position={[4.8, 9.5, 2.5]}
          intensity={isLampOn ? 0.4 : 2.8}
          color={isLampOn ? '#F4F1EA' : '#FFFFFF'}
        />

        {/* Front Key Light */}
        <directionalLight
          position={[0, 7.5, 7.5]}
          intensity={isLampOn ? 0.6 : 1.6}
          color={isLampOn ? '#F4F1EA' : '#FFFFFF'}
        />

        {/* Overhead Hanging Lightbulb Assembly with Ceiling Mount & Physics */}
        <OverheadLamp />

        {/* MonopolyHouseDiorama: ONLY mounted and visible once the lamp powers ON! */}
        {isLampOn && (
          <Suspense fallback={<CanvasLoader />}>
            <MonopolyHouseDiorama />
          </Suspense>
        )}

        {/* Ground Contact Shadow (Strictly 0 opacity when off so void is completely empty) */}
        <ContactShadows
          position={[0, -0.16, 0]}
          opacity={isLampOn ? 0.85 : 0}
          scale={11.0}
          blur={1.8}
          far={4.0}
          color="#0D0E11"
        />

        {/* Camera Rig */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
