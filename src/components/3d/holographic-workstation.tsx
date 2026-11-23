"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface HolographicWorkstationProps {
  visible: boolean;
}

export function HolographicWorkstation({ visible }: HolographicWorkstationProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = visible ? 1 : 0.0001;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 4.0
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.85, 0.75]}>
      {/* ── Natural Oak & Brushed Aluminum Standing Desk ── */}
      {/* Natural Oak Tabletop */}
      <RoundedBox args={[3.6, 0.07, 1.4]} radius={0.03} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial
          color="#d4a373"
          roughness={0.65}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Brushed Black Aluminum Ergonomic Dual Legs */}
      <mesh position={[-1.4, -0.5, 0]} castShadow>
        <boxGeometry args={[0.08, 0.95, 0.8]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[1.4, -0.5, 0]} castShadow>
        <boxGeometry args={[0.08, 0.95, 0.8]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Feet Base Bars */}
      <mesh position={[-1.4, -0.96, 0]} receiveShadow>
        <boxGeometry args={[0.12, 0.04, 1.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.4, -0.96, 0]} receiveShadow>
        <boxGeometry args={[0.12, 0.04, 1.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* ── Dual Dell UltraSharp 32" Borderless Monitors on Articulated Arm ── */}
      {/* Heavy Heavy Duty Articulated Monitor Desk Mount */}
      <mesh position={[0, 0.35, -0.45]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.7, 16]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Left Primary Display: Python / Django / FastAPI Backend Architecture */}
      <group position={[-0.85, 0.65, -0.32]} rotation={[0, 0.16, 0]}>
        <RoundedBox args={[1.5, 0.9, 0.03]} radius={0.02} smoothness={4} castShadow>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        {/* Anti-Glare IPS Matte Screen */}
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[1.46, 0.86]} />
          <meshStandardMaterial color="#020617" roughness={0.3} metalness={0.1} />
        </mesh>
        {/* Code Content Overlay */}
        <Text
          position={[-0.66, 0.32, 0.025]}
          fontSize={0.045}
          color="#38bdf8"
          anchorX="left"
          anchorY="top"
        >
          {`# FastAPI Enterprise Event Router\nfrom fastapi import FastAPI, BackgroundTasks\nfrom aiokafka import AIOKafkaProducer\n\napp = FastAPI(title="ADA Air-Gapped Engine")\nproducer = AIOKafkaProducer(bootstrap_servers=...)\n\n@app.post("/api/v1/telemetry/stream")\nasync def stream_event(payload: EventSchema):\n    await producer.send_and_wait("defense-audit", ...)\n    return {"status": "dispatched", "latency_ms": 1.2}`}
        </Text>
      </group>

      {/* Right Secondary Display: Kafka Real-Time Stream & Kubernetes Cluster */}
      <group position={[0.85, 0.65, -0.32]} rotation={[0, -0.16, 0]}>
        <RoundedBox args={[1.5, 0.9, 0.03]} radius={0.02} smoothness={4} castShadow>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[1.46, 0.86]} />
          <meshStandardMaterial color="#020617" roughness={0.3} metalness={0.1} />
        </mesh>
        <Text
          position={[-0.66, 0.32, 0.025]}
          fontSize={0.045}
          color="#10b981"
          anchorX="left"
          anchorY="top"
        >
          {`$ kubectl get pods -n prod-workloads\nNAME                    READY   STATUS    RESTARTS\nada-whisper-engine-0    1/1     Running   0\ntulasi-poultry-erp-api  3/3     Running   0\nkafka-cluster-broker-1  1/1     Running   0\nredis-cache-cluster-0   1/1     Running   0\n\n[Kafka Monitor] 42,800 events/sec | P99 2.1ms`}
        </Text>
      </group>

      {/* ── Open MacBook Pro Laptop on Anodized Aluminum Stand ── */}
      <group position={[-1.25, 0.14, 0.15]} rotation={[0, 0.35, 0]}>
        {/* Stand Base */}
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[0.28, 0.08, 0.22]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Laptop Chassis */}
        <RoundedBox args={[0.38, 0.015, 0.26]} radius={0.01} smoothness={4}>
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
        </RoundedBox>
        {/* Laptop Open Display Lid */}
        <group position={[0, 0.01, -0.13]} rotation={[-0.35, 0, 0]}>
          <RoundedBox args={[0.38, 0.25, 0.01]} radius={0.01} smoothness={4}>
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
          </RoundedBox>
          <mesh position={[0, 0, 0.007]}>
            <planeGeometry args={[0.36, 0.23]} />
            <meshBasicMaterial color="#0284c7" />
          </mesh>
        </group>
      </group>

      {/* ── Physical Modern Workspace Accessories ── */}
      {/* Matte Black Mechanical Keyboard */}
      <mesh position={[0, 0.045, 0.25]} castShadow>
        <boxGeometry args={[0.75, 0.02, 0.25]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Precision Mouse & Ergonomic Mat */}
      <mesh position={[0.55, 0.04, 0.25]} receiveShadow>
        <boxGeometry args={[0.26, 0.005, 0.32]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>
      <mesh position={[0.55, 0.05, 0.25]} castShadow>
        <boxGeometry args={[0.07, 0.025, 0.12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Ceramic Coffee Mug */}
      <group position={[0.95, 0.08, 0.28]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.11, 16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        {/* Coffee Liquid */}
        <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.042, 16]} />
          <meshStandardMaterial color="#3b1d11" roughness={0.2} />
        </mesh>
      </group>

      {/* Minimalist Potted Desk Succulent Plant */}
      <group position={[-1.5, 0.08, -0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.065, 0.05, 0.1, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.08, 0]} castShadow>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#10b981" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
