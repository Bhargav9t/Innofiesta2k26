import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html } from '@react-three/drei';
import OverheadLamp from './OverheadLamp';
import EcoDiorama from './EcoDiorama';
import CameraRig from './CameraRig';
import { useStage } from '../../context/StageContext';

function CanvasLoader() {
  return (
    <Html center>
      <div className="diorama-card !p-3 flex items-center gap-3 whitespace-nowrap text-[#F4F1EA] font-mono text-xs border border-[#C2410C]/40 bg-[#121316]">
        <div className="w-3.5 h-3.5 rounded-full border-2 border-t-[#EA580C] border-r-transparent animate-spin" />
        <span>Fabricating 12 FPS Eco-Diorama...</span>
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
        <fogExp2 attach="fog" args={['#0D0E11', 0.045]} />

        {/* Ambient Light:
            Near zero (0.08) when lamp is off so only the metal silhouette & cord are visible;
            Warms up slightly (0.35) when lamp illuminates the soundstage. */}
        <ambientLight
          intensity={isLampOn ? 0.35 : 0.08}
          color={isLampOn ? '#F4F1EA' : '#121316'}
        />

        {/* Hanging Cone Lightbulb Assembly & Interactive Pull Cord at [0, 7.5, 0] */}
        <OverheadLamp />

        {/* EcoDiorama positioned at [0, 0, 0] directly under the cone spotlight */}
        <Suspense fallback={<CanvasLoader />}>
          <EcoDiorama forceProcedural={forceProcedural} />
        </Suspense>

        {/* Ground Contact Shadow */}
        <ContactShadows
          position={[0, -0.96, 0]}
          opacity={isLampOn ? 0.8 : 0.15}
          scale={8.5}
          blur={1.8}
          far={3.8}
          color="#0D0E11"
        />

        {/* Camera Choreography Rig (Scroll Waypoints & Mouse Parallax) */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
