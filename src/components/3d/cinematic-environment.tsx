"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface CinematicEnvironmentProps {
  sceneIndex: number;
}

// ── Executive Tan Leather Conference Chair (Matches Photo) ─────────────────
function ConferenceChair({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Black Five-Star Wheeled Base */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.03, 12]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* Central Gas-Lift Column */}
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.38, 12]} />
        <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.2} />
      </mesh>
      {/* Cognac / Tan Leather Seat Cushion */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <boxGeometry args={[0.44, 0.08, 0.42]} />
        <meshStandardMaterial color="#b97746" roughness={0.65} metalness={0.08} />
      </mesh>
      {/* High-Back Contoured Tan Leather Backrest */}
      <mesh position={[0, 0.08, -0.19]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.58, 0.06]} />
        <meshStandardMaterial color="#b97746" roughness={0.65} metalness={0.08} />
      </mesh>
      {/* Headrest Cushion */}
      <mesh position={[0, 0.4, -0.21]} castShadow>
        <boxGeometry args={[0.34, 0.14, 0.07]} />
        <meshStandardMaterial color="#a76435" roughness={0.6} metalness={0.08} />
      </mesh>
      {/* Polished Black / Chrome Armrests */}
      {[-0.23, 0.23].map((x, idx) => (
        <group key={idx} position={[x, -0.06, 0]}>
          <mesh>
            <boxGeometry args={[0.03, 0.28, 0.03]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.14, 0.04]}>
            <boxGeometry args={[0.04, 0.02, 0.26]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ── Inside Executive Conference Room (Matches Photo) ───────────────────────
function ConferenceRoomInterior() {
  return (
    <group position={[3.6, -1.0, -1.8]} rotation={[0, -0.25, 0]}>
      {/* Long Executive White Boardroom Table */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.06, 4.4]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.12} />
      </mesh>

      {/* Modern Black Architectural Table Frame / Legs */}
      {[-1.6, 1.6].map((zPos, idx) => (
        <group key={idx} position={[0, -0.38, zPos]}>
          <mesh castShadow>
            <boxGeometry args={[0.9, 0.72, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.36, 0]}>
            <boxGeometry args={[1.05, 0.04, 0.22]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Row of Tan Leather Chairs (Corridor Side) */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((z, idx) => (
        <ConferenceChair
          key={`chair-left-${idx}`}
          position={[-0.85, 0, z]}
          rotationY={Math.PI / 2 + 0.1}
        />
      ))}

      {/* Row of Tan Leather Chairs (Window Side) */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((z, idx) => (
        <ConferenceChair
          key={`chair-right-${idx}`}
          position={[0.85, 0, z]}
          rotationY={-Math.PI / 2 - 0.1}
        />
      ))}

      {/* End Executive Head Chairs */}
      <ConferenceChair position={[0, 0, 2.5]} rotationY={Math.PI} />

      {/* Suspended Minimalist Linear Pendant LED Fixture */}
      <group position={[0, 1.45, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.04, 0.05, 4.0]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.028, 0]}>
          <boxGeometry args={[0.025, 0.008, 3.96]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* Support suspension cables */}
        {[-1.6, 0, 1.6].map((z, idx) => (
          <mesh key={idx} position={[0, 0.45, z]}>
            <cylinderGeometry args={[0.003, 0.003, 0.9, 6]} />
            <meshBasicMaterial color="#94a3b8" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ── Architectural Glass Partition Wall with Black Mullions & Signage ───────
function GlassPartitionWall() {
  return (
    <group position={[2.2, 0.4, -1.8]} rotation={[0, -0.25, 0]}>
      {/* Clear Architectural Glass Panels */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.03, 4.4, 6.2]} />
        <meshStandardMaterial
          color="#dbeafe"
          transparent
          opacity={0.16}
          roughness={0.06}
          metalness={0.2}
        />
      </mesh>

      {/* Frosted Manifestation Privacy Band Across Glass (Waist Height) */}
      <mesh position={[-0.016, -0.2, 0]}>
        <planeGeometry args={[0.01, 0.22]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.55}
          roughness={0.9}
        />
      </mesh>
      {/* Manifestation White Dots Band */}
      {[-2.8, -2.4, -2.0, -1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8].map((z, idx) => (
        <mesh key={idx} position={[-0.017, -0.15, z]}>
          <planeGeometry args={[0.02, 0.02]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </mesh>
      ))}

      {/* "Executive Conference 004" Wall Plaque Sign */}
      <group position={[-0.025, 0.55, 1.4]}>
        <mesh>
          <boxGeometry args={[0.015, 0.65, 0.5]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Accent Label Bar */}
        <mesh position={[-0.009, 0.16, 0]}>
          <boxGeometry args={[0.002, 0.03, 0.38]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        {/* Room Number 004 */}
        <mesh position={[-0.009, -0.12, 0]}>
          <boxGeometry args={[0.002, 0.08, 0.28]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Black Aluminum Top & Bottom Frame */}
      <mesh position={[0, 2.2, 0]}>
        <boxGeometry args={[0.06, 0.08, 6.24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -2.2, 0]}>
        <boxGeometry args={[0.06, 0.08, 6.24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Vertical Mullion Posts */}
      {[-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].map((zPos, idx) => (
        <mesh key={idx} position={[0, 0, zPos]}>
          <boxGeometry args={[0.05, 4.4, 0.05]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* Door Handle Frame & Hardware */}
      <group position={[-0.03, -0.2, 0.45]}>
        <mesh>
          <boxGeometry args={[0.03, 0.9, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

// ── Background Executive Window Wall Overlooking City ─────────────────────
function HighRiseWindowWall() {
  return (
    <group position={[0, 0.5, -4.6]}>
      {/* Panorama Skyline Backdrop Plane */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[22, 11]} />
        <meshBasicMaterial color="#e0f2fe" />
      </mesh>

      {/* Distant Architectural Towers Silhouette with Realistic Office Windows */}
      {[-7.5, -5.2, -3.0, -0.8, 1.6, 3.8, 6.2, 8.4].map((x, idx) => (
        <mesh key={idx} position={[x, -0.6 + (idx % 3) * 0.4, -0.05]}>
          <boxGeometry args={[1.5, 4.2 + (idx % 4) * 0.9, 0.05]} />
          <meshStandardMaterial
            color="#94a3b8"
            roughness={0.6}
            metalness={0.15}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}

      {/* Massive Floor-to-Ceiling Structural Glass Wall Mullions */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.02]}>
          <boxGeometry args={[0.08, 9.2, 0.08]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 4.2, 0.02]}>
        <boxGeometry args={[18, 0.1, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -4.2, 0.02]}>
        <boxGeometry args={[18, 0.1, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

// ── White Acoustic Drop-Ceiling with Circular Downlights ───────────────────
function DropCeilingGrid() {
  return (
    <group position={[0, 2.55, 0]}>
      {/* Main Ceiling Plane */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.9} metalness={0.0} />
      </mesh>
      {/* Circular Recessed Downlight Rings */}
      {[-3, -1, 1, 3].map((x, i) =>
        [-2, 0, 2].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, -0.01, z]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.06, 0.09, 16]} />
            <meshBasicMaterial color="#e2e8f0" />
          </mesh>
        ))
      )}
    </group>
  );
}

export function CinematicEnvironment({ sceneIndex }: CinematicEnvironmentProps) {
  return (
    <>
      {/* Pearl White & Warm Sky Blue Environmental Dome */}
      <color attach="background" args={["#f8fafc"]} />

      {/* Warm Ambient Sunlight & Daylight Fill */}
      <ambientLight intensity={1.75} color="#fffbeb" />

      {/* Main Directional Morning Sunlight Streaming Through Window Wall (Matches Photo) */}
      <directionalLight
        position={[7.5, 8.5, 3.2]}
        intensity={2.8}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0004}
      />

      {/* Soft Sky Blue Exterior Reflection Light */}
      <directionalLight position={[-6, 5, 2]} intensity={1.2} color="#38bdf8" />

      {/* Warm Corporate Interior Fill Light */}
      <pointLight position={[1, 3.5, 0]} intensity={1.4} color="#fed7aa" distance={12} />

      {/* Executive Carpet Floor (Corridor & Presentation Floor) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.86, 0]}
        receiveShadow
      >
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial
          color="#cbd5e1"
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      {/* Dramatic Diagonal Sunlight Beam Shadows on Floor (Matches Photo) */}
      <group position={[-0.5, -1.85, 0.4]} rotation={[-Math.PI / 2, 0, -0.32]}>
        {[-2.5, -0.5, 1.5].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <planeGeometry args={[8.5, 1.1]} />
            <meshBasicMaterial
              color="#fffbeb"
              transparent
              opacity={0.32}
            />
          </mesh>
        ))}
      </group>

      {/* Architectural Ceiling */}
      <DropCeilingGrid />

      {/* 3D Glass Partition Wall with Manifestation & Room Sign */}
      <GlassPartitionWall />

      {/* 3D Inside Executive Conference Room Table & Chairs */}
      <ConferenceRoomInterior />

      {/* 3D High-Rise Window Wall Overlooking City */}
      <HighRiseWindowWall />
    </>
  );
}
