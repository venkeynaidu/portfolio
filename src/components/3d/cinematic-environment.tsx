"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface CinematicEnvironmentProps {
  sceneIndex: number;
}

// Architectural Glass Partition Wall with Black Aluminum Mullions
function GlassPartitionWall() {
  return (
    <group position={[2.2, 0.4, -1.8]} rotation={[0, -0.25, 0]}>
      {/* Clear Architectural Glass Panels with Realistic Subsurface Reflection */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.03, 4.4, 5.2]} />
        <meshStandardMaterial
          color="#bae6fd"
          transparent
          opacity={0.18}
          roughness={0.08}
          metalness={0.15}
        />
      </mesh>

      {/* Black Aluminum Structural Mullions / Frame */}
      <mesh position={[0, 2.2, 0]}>
        <boxGeometry args={[0.06, 0.08, 5.24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -2.2, 0]}>
        <boxGeometry args={[0.06, 0.08, 5.24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Vertical Mullion Posts */}
      {[-2.5, -1.25, 0, 1.25, 2.5].map((zPos, idx) => (
        <mesh key={idx} position={[0, 0, zPos]}>
          <boxGeometry args={[0.05, 4.4, 0.05]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* Horizontal Waist Divider Rail */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.05, 0.04, 5.2]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

// Background Executive Window Wall Overlooking City
function HighRiseWindowWall() {
  return (
    <group position={[0, 0.5, -4.2]}>
      {/* Panorama Skyline Backdrop Plane */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[18, 9]} />
        <meshBasicMaterial color="#f0f9ff" />
      </mesh>

      {/* Distant Architectural Towers Silhouette */}
      {[-6, -4, -1.5, 1.2, 3.8, 6.2].map((x, idx) => (
        <mesh key={idx} position={[x, -0.6 + (idx % 3) * 0.4, -0.05]}>
          <boxGeometry args={[1.4, 3.8 + (idx % 4) * 0.8, 0.05]} />
          <meshStandardMaterial
            color="#cbd5e1"
            roughness={0.8}
            metalness={0.1}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {/* Massive Floor-to-Ceiling Structural Glass Wall Frame */}
      {[-7, -3.5, 0, 3.5, 7].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.02]}>
          <boxGeometry args={[0.08, 8.5, 0.08]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 3.8, 0.02]}>
        <boxGeometry args={[16, 0.1, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -3.8, 0.02]}>
        <boxGeometry args={[16, 0.1, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function CinematicEnvironment({ sceneIndex }: CinematicEnvironmentProps) {
  return (
    <>
      {/* Pearl White & Warm Ivory Sky Dome */}
      <color attach="background" args={["#f8fafc"]} />

      {/* Warm Ambient Sunlight & Daylight Fill */}
      <ambientLight intensity={1.6} color="#fffbeb" />

      {/* Main Directional Morning Sunlight Streaming Through Skyline Windows */}
      <directionalLight
        position={[6, 9, 4]}
        intensity={2.4}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />

      {/* Soft Sky Blue Exterior Reflection Light */}
      <directionalLight position={[-6, 5, 2]} intensity={1.2} color="#38bdf8" />

      {/* Warm Corporate Interior Fill Light */}
      <pointLight position={[0, 4, 1]} intensity={1.5} color="#fed7aa" distance={12} />

      {/* Polished Architectural Travertine & Hardwood Studio Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.86, 0]}
        receiveShadow
      >
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial
          color="#f1f5f9"
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>

      {/* Subtle Architectural Hairline Grid on Floor */}
      <gridHelper
        args={[42, 42, "#94a3b8", "#e2e8f0"]}
        position={[0, -1.85, 0]}
      />

      {/* 3D Glass Partition Wall */}
      <GlassPartitionWall />

      {/* 3D High-Rise Window Wall Overlooking City */}
      <HighRiseWindowWall />

      {/* Minimalist Linear LED Pendant Fixture Hanging from Ceiling */}
      <group position={[1.4, 2.2, -1.2]} rotation={[0, -0.25, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.04, 0.05, 3.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.028, 0]}>
          <boxGeometry args={[0.025, 0.008, 3.16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* Support suspension cables */}
        <mesh position={[0, 0.45, -1.2]}>
          <cylinderGeometry args={[0.003, 0.003, 0.9, 6]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[0, 0.45, 1.2]}>
          <cylinderGeometry args={[0.003, 0.003, 0.9, 6]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
      </group>
    </>
  );
}
