"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, ContactShadows, Environment, Float, Lightformer, Text3D } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

export type Pointer = { x: number; y: number; scroll: number };

/**
 * The hero centrepiece: Jonathan's initial as a glossy, softly bevelled object,
 * lit like a product shot.
 */
function Piece({ letter, pointer, still }: { letter: string; pointer: React.RefObject<Pointer>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { size } = useThree();
  // fit the letter to its stage: smaller on narrow or short screens
  const s = Math.min(size.width / 560, size.height / 470, 1.3);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const p = pointer.current ?? { x: 0, y: 0, scroll: 0 };
    const k = still ? 1 : 1 - Math.exp(-dt * 3);
    g.rotation.y += (p.x * 0.55 + p.scroll * 1.2 - 0.25 - g.rotation.y) * k;
    g.rotation.x += (-p.y * 0.3 + 0.08 - g.rotation.x) * k;
  });

  return (
    <group ref={group} scale={s}>
      <Float speed={still ? 0 : 1.4} rotationIntensity={still ? 0 : 0.25} floatIntensity={still ? 0 : 0.6}>
        <Center>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={3.1}
            height={1.15}
            curveSegments={28}
            bevelEnabled
            bevelSize={0.16}
            bevelThickness={0.28}
            bevelSegments={12}
          >
            {letter}
            <meshPhysicalMaterial color="#15803d" roughness={0.16} metalness={0.12} clearcoat={1} clearcoatRoughness={0.04} sheen={0.4} sheenColor="#86efac" />
          </Text3D>
        </Center>
      </Float>
    </group>
  );
}

export default function StudioScene({ letter, pointer, still }: { letter: string; pointer: React.RefObject<Pointer>; still: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : "always"}
      camera={{ position: [0, 0.3, 10], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
      aria-hidden
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <Piece letter={letter} pointer={pointer} still={still} />
        <ContactShadows position={[0, -2.4, 0]} opacity={0.35} scale={12} blur={2.8} far={5} color="#101410" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[0, 5, 3]} scale={[10, 3, 1]} />
          <Lightformer form="rect" intensity={2.2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={1.4} color="#d9f5e3" position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="ring" intensity={1.2} position={[0, 0, 6]} scale={3} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
