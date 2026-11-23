"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { ProjectWorldKey, CompanyOfficeKey } from "@/context/portfolio-context";

interface CinematicHumanPresenterProps {
  sceneIndex: number;
  scrollProgress: number;
  activeProjectWorld?: ProjectWorldKey;
  activeCompanyOffice?: CompanyOfficeKey;
}

type Vec3 = [number, number, number];

interface PresenterWaypoint {
  /** Floor position [x, z] where Venkatesh walks to */
  spot: [number, number];
  /** Body yaw rotation when standing at presenter spot */
  yaw: number;
  /** Points in world space the presenter gestures toward */
  targets: Vec3[];
  /** Base conversation animation */
  talk: "agree" | "idle";
  /** Welcome wave flag on first arrival */
  wave?: boolean;
}

// ── Stage Directions for Each Story Scene ─────────────────────────────────
const SCENE_WAYPOINTS: Record<number, PresenterWaypoint> = {
  // Scene 01: Hero Introduction – Standing near sunlit glass window, looking at visitor with natural welcoming gesture
  0: { spot: [1.2, 0.45], yaw: -0.28, targets: [[2.0, -0.85, -1.0], [0, 0.2, 3.5]], talk: "agree", wave: true },
  // Scene 02: About Me – Near executive presentation wall explaining career journey
  1: { spot: [1.75, 0.4], yaw: -0.42, targets: [[0.5, 0.35, -1.6], [0, 0.8, -2.0]], talk: "agree" },
  // Scene 03: Skills – Standing beside high-performance workstation desk
  2: { spot: [-0.65, 0.2], yaw: 0.32, targets: [[0.7, -0.15, -0.5], [-0.3, 0.45, -1.1]], talk: "agree" },
  // Scene 06: Achievements – Executive presentation room
  5: { spot: [-1.4, 0.35], yaw: 0.38, targets: [[0.2, 0.6, -1.8], [1.2, -0.4, -1.0]], talk: "agree" },
  // Scene 07: Contact – Friendly welcoming closing
  6: { spot: [0.25, 0.6], yaw: 0.05, targets: [[-1.5, -0.8, -0.5], [0, 0, 4.0]], talk: "agree", wave: true },
};

const COMPANY_WAYPOINTS: Record<CompanyOfficeKey, PresenterWaypoint> = {
  // MicroGenesis (ADA) – Defense aerospace mission wall
  microgenesis: { spot: [-1.65, 0.25], yaw: 0.48, targets: [[0, -0.1, -2.2], [1.5, -0.9, -0.8]], talk: "agree" },
  // Tulasi Tech – Agricultural operations center
  tulasi: { spot: [-1.35, -0.2], yaw: 0.44, targets: [[0, -0.15, -2.2], [-1.7, -0.9, -0.8]], talk: "agree" },
  // Arowana Consulting – Enterprise banking suite
  arowana: { spot: [-1.95, 0.45], yaw: 0.52, targets: [[0, -0.05, -2.2], [1.7, -0.9, -0.7]], talk: "agree" },
};

const PROJECT_WAYPOINTS: Record<ProjectWorldKey, PresenterWaypoint> = {
  // Poultry Farm – Standing beside nest, pointing at hatching chick and farm monitors
  poultry: { spot: [-0.75, 0.18], yaw: 0.36, targets: [[-1.2, -1.5, 0.6], [0, 0.65, -0.8], [-1.5, -1.5, -0.6]], talk: "agree" },
  // ADA Defense – Beside rotating radar and satellite comms
  defence: { spot: [-0.7, 0.22], yaw: 0.34, targets: [[0, 0.55, -2.0], [0.85, -0.95, -0.6]], talk: "agree" },
  // Beverage – Bottling line conveyor & liquid filling nozzle
  beverage: { spot: [-0.85, 0.08], yaw: 0.38, targets: [[0, -1.05, -0.6], [0.55, 0.5, -1.6]], talk: "agree" },
  // E-Commerce – Beside shopping cart and floating product card
  ecommerce: { spot: [-0.8, 0.12], yaw: 0.38, targets: [[0, 0.35, -1.4], [1.05, -1.15, -0.3]], talk: "agree" },
  // Hardware / Servo – Beside robotic arm
  hardware: { spot: [-0.75, 0.12], yaw: 0.38, targets: [[0, -0.95, -0.6], [0.45, 0.5, -1.6]], talk: "agree" },
  // Community Matrimony
  community: { spot: [-0.65, 0.18], yaw: 0.3, targets: [[-1.0, -0.2, -1.2], [1.0, -0.2, -1.2]], talk: "agree" },
};

function getPresenterWaypoint(
  sceneIndex: number,
  world: ProjectWorldKey,
  office: CompanyOfficeKey
): PresenterWaypoint {
  if (sceneIndex === 3) return COMPANY_WAYPOINTS[office] ?? COMPANY_WAYPOINTS.microgenesis;
  if (sceneIndex === 4) return PROJECT_WAYPOINTS[world] ?? PROJECT_WAYPOINTS.poultry;
  return SCENE_WAYPOINTS[sceneIndex] ?? SCENE_WAYPOINTS[0];
}

const CYCLE_TIME = 7.5;
const WALK_SPEED = 1.35;
const FLOOR_Y = -1.85;

// Scratch vectors for zero GC allocations
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _q3 = new THREE.Quaternion();
const _identity = new THREE.Quaternion();

function aimBone(bone: THREE.Object3D, child: THREE.Object3D, targetDir: THREE.Vector3, weight: number) {
  if (weight <= 0.001 || !bone.parent) return;
  bone.getWorldPosition(_v1);
  child.getWorldPosition(_v2);
  const current = _v2.sub(_v1).normalize();
  _q1.setFromUnitVectors(current, targetDir);
  _q2.copy(_identity).slerp(_q1, weight);
  bone.getWorldQuaternion(_q3);
  _q2.multiply(_q3);
  bone.parent.getWorldQuaternion(_q3).invert();
  bone.quaternion.copy(_q3.multiply(_q2));
  bone.updateMatrixWorld(true);
}

function lookAtTarget(head: THREE.Object3D, bodyQuat: THREE.Quaternion, target: THREE.Vector3, weight: number) {
  if (weight <= 0.001 || !head.parent) return;
  head.getWorldPosition(_v1);
  _dir.copy(target).sub(_v1).normalize();
  const forward = _v2.set(0, 0, 1).applyQuaternion(bodyQuat);
  _q1.setFromUnitVectors(forward, _dir);
  _q2.copy(_identity).slerp(_q1, weight * 0.65);
  head.getWorldQuaternion(_q3);
  _q2.multiply(_q3);
  head.parent.getWorldQuaternion(_q3).invert();
  head.quaternion.copy(_q3.multiply(_q2));
  head.updateMatrixWorld(true);
}

export function CinematicHumanPresenter({
  sceneIndex,
  scrollProgress,
  activeProjectWorld = "poultry",
  activeCompanyOffice = "microgenesis",
}: CinematicHumanPresenterProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const faceGroupRef = useRef<THREE.Group>(null!);
  const collarGroupRef = useRef<THREE.Group>(null!);
  const watchGroupRef = useRef<THREE.Group>(null!);
  const hairGroupRef = useRef<THREE.Group>(null!);

  const bones = useRef<{
    head?: THREE.Object3D;
    neck?: THREE.Object3D;
    leftHand?: THREE.Object3D;
    rArm?: THREE.Object3D;
    rFore?: THREE.Object3D;
    rHand?: THREE.Object3D;
  }>({});

  const { scene, animations } = useGLTF("/character.glb");
  const { actions } = useAnimations(animations, groupRef);
  const currentActionRef = useRef<string>("");

  const arrivedAtRef = useRef(0);
  const walkingRef = useRef(false);
  const pointWeight = useRef(0);
  const waveWeight = useRef(0);
  const lookWeight = useRef(0);
  const lookTarget = useRef(new THREE.Vector3(0, 0, 5));
  const yawRef = useRef(0);

  // Authenticated real portrait texture of Garaga Venkatesh
  const faceTexture = useTexture("/avatar-face.png");

  useMemo(() => {
    if (faceTexture) {
      faceTexture.colorSpace = THREE.SRGBColorSpace;
      faceTexture.minFilter = THREE.LinearFilter;
      faceTexture.generateMipmaps = false;
    }
  }, [faceTexture]);

  // Apply Realistic Human Materials: Natural Skin & Modern Smart Business-Casual Wardrobe
  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (!mat) return;

        // Natural warm Indian skin tone
        const humanSkinColor = new THREE.Color("#9e674a");
        // Deep tailored navy formal shirt
        const navyShirtColor = new THREE.Color("#1e293b");

        if (mesh.name.toLowerCase().includes("joint")) {
          // Human skin tone for all joints, hands, neck
          mat.color = humanSkinColor;
          mat.roughness = 0.68;
          mat.metalness = 0.0;
        } else {
          // Smart tailored shirt fabric (non-robotic, pure matte cloth texture)
          mat.color = navyShirtColor;
          mat.roughness = 0.88;
          mat.metalness = 0.0;
        }
      }
    });

    const bone = (name: string) =>
      scene.getObjectByName(`mixamorig${name}`) ||
      scene.getObjectByName(`mixamorig:${name}`) ||
      scene.getObjectByName(name);

    bones.current = {
      head: bone("Head"),
      neck: bone("Neck"),
      leftHand: bone("LeftHand"),
      rArm: bone("RightArm"),
      rFore: bone("RightForeArm"),
      rHand: bone("RightHand"),
    };
  }, [scene]);

  const playAction = (name: string, fade = 0.45) => {
    if (currentActionRef.current === name) return;
    const next = actions[name];
    if (!next) return;
    const prev = actions[currentActionRef.current];
    next.reset().fadeIn(fade).play();
    prev?.fadeOut(fade);
    currentActionRef.current = name;
  };

  useEffect(() => {
    arrivedAtRef.current = -1;
  }, [sceneIndex, activeProjectWorld, activeCompanyOffice]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(delta, 0.05);
    const now = state.clock.elapsedTime;
    const waypoint = getPresenterWaypoint(sceneIndex, activeProjectWorld, activeCompanyOffice);

    // ── Smooth Locomotion & Walking Transition ──
    const dx = waypoint.spot[0] - group.position.x;
    const dz = waypoint.spot[1] - group.position.z;
    const dist = Math.hypot(dx, dz);
    group.position.y = FLOOR_Y;

    let targetYaw: number;
    if (dist > 0.06) {
      walkingRef.current = true;
      const step = Math.min(dist, WALK_SPEED * dt);
      group.position.x += (dx / dist) * step;
      group.position.z += (dz / dist) * step;
      targetYaw = Math.atan2(dx, dz);
      playAction(dist > 0.25 ? "walk" : waypoint.talk, 0.3);
    } else {
      if (walkingRef.current || arrivedAtRef.current < 0) arrivedAtRef.current = now;
      walkingRef.current = false;
      targetYaw = waypoint.yaw + state.pointer.x * 0.12;

      if (pointWeight.current > 0.01) {
        const tIdx = Math.floor(Math.max(0, now - arrivedAtRef.current) / CYCLE_TIME) % waypoint.targets.length;
        const [tx, , tz] = waypoint.targets[tIdx];
        const toTarget = Math.atan2(tx - group.position.x, tz - group.position.z);
        const diff = Math.atan2(Math.sin(toTarget - waypoint.yaw), Math.cos(toTarget - waypoint.yaw));
        targetYaw += Math.max(-1.1, Math.min(1.1, diff * 0.45)) * pointWeight.current;
      }
    }

    let yawDelta = targetYaw - yawRef.current;
    yawDelta = Math.atan2(Math.sin(yawDelta), Math.cos(yawDelta));
    yawRef.current += yawDelta * Math.min(1, dt * (walkingRef.current ? 6.0 : 3.5));
    group.rotation.y = yawRef.current;

    // ── Natural Performance Cycle (Looking, Pointing, Explaining) ──
    const t = walkingRef.current ? -1 : now - arrivedAtRef.current;
    const phase = t < 0 ? -1 : t % CYCLE_TIME;
    const cycleIndex = t < 0 ? 0 : Math.floor(t / CYCLE_TIME);
    const target = waypoint.targets[cycleIndex % waypoint.targets.length];

    let wantPoint = 0;
    let wantWave = 0;
    let wantLook = 0;

    if (phase >= 0) {
      if (waypoint.wave && t < 2.6) {
        wantWave = 1;
        wantLook = 1;
        lookTarget.current.copy(state.camera.position);
        playAction("idle");
      } else if (phase < 1.4) {
        wantLook = 1; // Eye contact with visitor
        lookTarget.current.copy(state.camera.position);
        playAction("idle");
      } else if (phase < 4.5) {
        wantPoint = 1; // Turn and point at 3D demonstration
        wantLook = 1;
        lookTarget.current.set(...target);
        playAction("idle");
      } else {
        wantLook = 0.85; // Look back to visitor while nodding and explaining
        lookTarget.current.copy(state.camera.position);
        playAction(waypoint.talk);
      }
    }

    const k = Math.min(1, dt * 4.0);
    pointWeight.current += (wantPoint - pointWeight.current) * k;
    waveWeight.current += (wantWave - waveWeight.current) * k;
    lookWeight.current += (wantLook - lookWeight.current) * k;

    // Inverse Kinematics for arm pointing
    const b = bones.current;
    group.updateMatrixWorld(true);
    const bodyQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawRef.current);

    if (b.rArm && b.rFore && b.rHand) {
      if (pointWeight.current > 0.001) {
        b.rArm.getWorldPosition(_v1);
        const aim = new THREE.Vector3(...target).sub(_v1).normalize();
        aimBone(b.rArm, b.rFore, aim, pointWeight.current * 0.9);
        aimBone(b.rFore, b.rHand, aim, pointWeight.current * 0.85);
      }
      if (waveWeight.current > 0.001) {
        const side = new THREE.Vector3(-0.75, 0.35, 0.35).applyQuaternion(bodyQuat).normalize();
        aimBone(b.rArm, b.rFore, side, waveWeight.current * 0.9);
        const sway = Math.sin(now * 9) * 0.35;
        const up = new THREE.Vector3(-0.2 + sway, 1, 0.25).applyQuaternion(bodyQuat).normalize();
        aimBone(b.rFore, b.rHand, up, waveWeight.current * 0.9);
      }
    }

    if (b.head) lookAtTarget(b.head, bodyQuat, lookTarget.current, lookWeight.current);

    // Sync accessories with skeletal bones
    if (b.head && faceGroupRef.current) {
      const p = b.head.getWorldPosition(new THREE.Vector3());
      const q = b.head.getWorldQuaternion(new THREE.Quaternion());
      faceGroupRef.current.position.copy(p).add(new THREE.Vector3(0, 0.1, 0.235).applyQuaternion(q));
      faceGroupRef.current.quaternion.copy(q);
    }
    if (b.head && hairGroupRef.current) {
      const p = b.head.getWorldPosition(new THREE.Vector3());
      const q = b.head.getWorldQuaternion(new THREE.Quaternion());
      hairGroupRef.current.position.copy(p).add(new THREE.Vector3(0, 0.18, -0.02).applyQuaternion(q));
      hairGroupRef.current.quaternion.copy(q);
    }
    if (b.neck && collarGroupRef.current) {
      b.neck.getWorldPosition(collarGroupRef.current.position);
      b.neck.getWorldQuaternion(collarGroupRef.current.quaternion);
    }
    if (b.leftHand && watchGroupRef.current) {
      b.leftHand.getWorldPosition(watchGroupRef.current.position);
      b.leftHand.getWorldQuaternion(watchGroupRef.current.quaternion);
    }
  });

  return (
    <>
      {/* Real Rigged Human Model (Scaled to true human height 1.85m) */}
      <primitive ref={groupRef} object={scene} scale={1.08} position={[1.2, FLOOR_Y, 0.45]} />

      {/* Realistic Human Face Plate & Beard Mesh matching Venkatesh */}
      <group ref={faceGroupRef} scale={0.44}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.56, 0.74, 32, 32]} />
          <meshStandardMaterial
            map={faceTexture}
            transparent
            roughness={0.5}
            metalness={0.0}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Soft skin-toned backing */}
        <mesh position={[0, 0, -0.015]}>
          <planeGeometry args={[0.58, 0.76]} />
          <meshStandardMaterial color="#9e674a" roughness={0.65} metalness={0.0} />
        </mesh>
      </group>

      {/* Realistic Hair Volume on Head */}
      <group ref={hairGroupRef} scale={0.42}>
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.34, 16, 16]} />
          <meshStandardMaterial color="#1a1512" roughness={0.9} metalness={0.05} />
        </mesh>
      </group>

      {/* Open Formal Shirt Collar (Smart Business Casual, No Tie) */}
      <group ref={collarGroupRef} scale={1.0}>
        <mesh position={[-0.07, 0.02, 0.06]} rotation={[0.25, 0, 0.35]}>
          <boxGeometry args={[0.14, 0.05, 0.06]} />
          <meshStandardMaterial color="#0f172a" roughness={0.85} />
        </mesh>
        <mesh position={[0.07, 0.02, 0.06]} rotation={[0.25, 0, -0.35]}>
          <boxGeometry args={[0.14, 0.05, 0.06]} />
          <meshStandardMaterial color="#0f172a" roughness={0.85} />
        </mesh>
      </group>

      {/* Luxury Stainless Steel & Sapphire Executive Wristwatch */}
      <group ref={watchGroupRef} scale={0.72}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.045, 16]} />
          <meshStandardMaterial color="#1e1b18" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.046, 0.046, 0.016, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.088, 0]}>
          <cylinderGeometry args={[0.038, 0.038, 0.006, 24]} />
          <meshStandardMaterial color="#0284c7" metalness={0.4} roughness={0.1} />
        </mesh>
      </group>
    </>
  );
}

useGLTF.preload("/character.glb");
