"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** The word behind the glass: drawn into a canvas texture so it refracts. */
function useTimeTexture(family: string, invalidate: () => void) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 1024;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
  useEffect(() => {
    let alive = true;
    const draw = async () => {
      try {
        await document.fonts.load(`600 100px ${family}`);
      } catch {}
      if (!alive) return;
      const c = tex.image as HTMLCanvasElement;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#f5f5f2";
      ctx.fillRect(0, 0, c.width, c.height);
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      ctx.fillStyle = "#111";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 520px ${family}, -apple-system, "Segoe UI", sans-serif`;
      ctx.fillText(`${hh}:${mm}`, c.width / 2, c.height / 2 + 20);
      ctx.font = `500 64px ${family}, sans-serif`;
      ctx.fillStyle = "#8a8f98";
      ctx.fillText("H O U R", c.width / 2, c.height - 110);
      tex.needsUpdate = true;
      invalidate();
    };
    draw();
    const id = window.setInterval(draw, 15000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, [tex, family, invalidate]);
  return tex;
}

function Slab({ progress, still, family }: { progress: React.RefObject<number>; still: boolean; family: string }) {
  const ref = useRef<THREE.Group>(null);
  const { viewport, invalidate } = useThree();
  const tex = useTimeTexture(family, invalidate);
  const scale = Math.min(1, viewport.width / 5.2);

  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const p = still ? 0.62 : progress.current ?? 0;
    const targetY = -0.6 + p * Math.PI * 1.35;
    const targetX = 0.18 - p * 0.3;
    const k = still ? 1 : 1 - Math.exp(-dt * 2.4); // heavy, as if it had mass
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.position.y = still ? 0.15 : 0.15 + Math.sin(state.clock.elapsedTime * 0.6) * 0.03;
  });

  return (
    <>
      <mesh position={[0, 0.2, -1.6]} scale={[7.5 * scale, 3.75 * scale, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <group ref={ref} scale={scale}>
        <RoundedBox args={[1.9, 2.3, 0.55]} radius={0.42} smoothness={8}>
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={0.55}
            roughness={0.02}
            ior={1.48}
            chromaticAberration={0.06}
            anisotropy={0.1}
            distortion={0.05}
            distortionScale={0.2}
            temporalDistortion={0}
            backside
            backsideThickness={0.3}
            color="#ffffff"
          />
        </RoundedBox>
      </group>
    </>
  );
}

export default function HourOfGlassScene({ progress, still = false, family = "system-ui" }: { progress: React.RefObject<number>; still?: boolean; family?: string }) {
  return (
    <Canvas
      className="!absolute inset-0"
      frameloop={still ? "demand" : "always"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 32 }}
      gl={{ antialias: true }}
      aria-hidden
    >
      <color attach="background" args={["#f5f5f2"]} />
      <Slab progress={progress} still={still} family={family} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 2]} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 1, 1]} />
        <Lightformer form="ring" intensity={1} position={[0, 0, 4]} scale={2} />
      </Environment>
    </Canvas>
  );
}
