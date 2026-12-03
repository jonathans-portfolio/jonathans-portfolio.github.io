"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Text3D } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

const LOOP = 16;
const CAM = new THREE.Vector3(0, 1.6, 9); // the one angle
const PIVOT = new THREE.Vector3(0, 1, -3);
const D0 = 9; // reference depth for the "sign"
const K = -0.11; // base line slope seen from CAM

const LETTERS = [
  { ch: "M", u: -2.05, z: 1.5 },
  { ch: "A", u: -0.7, z: -6 },
  { ch: "K", u: 0.62, z: -1.5 },
  { ch: "E", u: 1.9, z: -10, accent: true },
];

function camAt(t: number, out: THREE.Vector3) {
  const s = Math.sin((t / LOOP) * Math.PI * 2 - Math.PI); // 0 at t = LOOP/2
  const theta = 1.25 * Math.sign(s) * Math.pow(Math.abs(s), 1.9);
  const R = CAM.distanceTo(new THREE.Vector3(PIVOT.x, CAM.y, PIVOT.z));
  out.set(PIVOT.x + Math.sin(theta) * R, CAM.y + Math.abs(s) * 2.2, PIVOT.z + Math.cos(theta) * R);
  return out;
}

function Rig({ clock, playing, onTick }: { clock: React.RefObject<number>; playing: boolean; onTick: (t: number) => void }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, dt) => {
    if (playing) clock.current = (clock.current ?? 0) + dt;
    const t = clock.current ?? 0;
    camAt(t % LOOP, v);
    camera.position.copy(v);
    camera.lookAt(PIVOT.x, 1.4, PIVOT.z + 3);
    onTick(t);
  });
  return null;
}

function Stones() {
  const rubble = useMemo(() => {
    const out: { p: [number, number, number]; s: [number, number, number]; r: number }[] = [];
    let seed = 4;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) {
      const h = 0.3 + rnd() * 2.2;
      out.push({ p: [(rnd() - 0.5) * 30, h / 2 - 0.2, -18 + rnd() * 22], s: [0.4 + rnd() * 1.1, h, 0.3 + rnd() * 0.7], r: rnd() * Math.PI });
    }
    return out;
  }, []);

  return (
    <group>
      {LETTERS.map((l) => {
        const d = CAM.z - l.z;
        const sc = d / D0;
        const x = l.u * sc;
        const baseY = CAM.y + K * d;
        return (
          <group key={l.ch}>
            <group position={[x, baseY, l.z]} scale={sc}>
              <Center bottom disableZ={false}>
                <Text3D font="/fonts/helvetiker_bold.typeface.json" size={1} height={0.55} curveSegments={6} bevelEnabled bevelSize={0.015} bevelThickness={0.02} castShadow receiveShadow>
                  {l.ch}
                  <meshStandardMaterial color={l.accent ? "#2d2be6" : "#d9d4c7"} roughness={0.92} metalness={0} />
                </Text3D>
              </Center>
            </group>
            {baseY > 0 ? (
              <mesh position={[x, baseY / 2, l.z]} castShadow receiveShadow>
                <boxGeometry args={[0.9 * sc, baseY, 0.7 * sc]} />
                <meshStandardMaterial color="#3a3833" roughness={1} />
              </mesh>
            ) : null}
          </group>
        );
      })}
      {rubble.map((r, i) => (
        <mesh key={i} position={r.p} rotation-y={r.r} castShadow receiveShadow>
          <boxGeometry args={r.s} />
          <meshStandardMaterial color="#5a5750" roughness={1} />
        </mesh>
      ))}
      <mesh rotation-x={-Math.PI / 2} receiveShadow position={[0, 0, -5]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#1b1a1c" roughness={1} />
      </mesh>
    </group>
  );
}

export default function MonolithsScene({
  clock,
  playing,
  onTick,
  still,
}: {
  clock: React.RefObject<number>;
  playing: boolean;
  onTick: (t: number) => void;
  still: boolean;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : "always"}
      camera={{ position: [CAM.x, CAM.y, CAM.z], fov: 38, near: 0.1, far: 80 }}
      className="!absolute inset-0"
      aria-hidden
    >
      <color attach="background" args={["#0e0e10"]} />
      <fog attach="fog" args={["#0e0e10", 9, 34]} />
      <ambientLight intensity={0.18} />
      <directionalLight position={[-12, 5, 4]} intensity={2.4} color="#fff3df" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <directionalLight position={[8, 3, -10]} intensity={0.4} color="#8f9bff" />
      <Suspense fallback={null}>
        <Stones />
      </Suspense>
      <Rig clock={clock} playing={playing} onTick={onTick} />
    </Canvas>
  );
}
