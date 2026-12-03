"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Colour = { shell: string; band: string; soft: string; pivot: string };

const damp = (a: number, b: number, k: number) => a + (b - a) * k;

function Headphones({ colour, exploded, collar, angle, drag, still, labels }: { colour: Colour; exploded: boolean; collar: boolean; angle: [number, number]; drag: React.RefObject<{ x: number; y: number }>; still: boolean; labels: React.RefObject<(HTMLElement | null)[]> }) {
  const root = useRef<THREE.Group>(null);
  const band = useRef<THREE.Group>(null);
  const cups = useRef<THREE.Group[]>([]);
  const pads = useRef<THREE.Mesh[]>([]);
  // callout anchors: projected to screen each frame so the DOM labels track the object
  const anchors = useRef<THREE.Object3D[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const bandGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const a = Math.PI * (i / 40);
      pts.push(new THREE.Vector3(Math.cos(a) * 0.85, 0.62 + Math.sin(a) * 0.74, 0));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.065, 20, false);
  }, []);
  const padBandGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 30; i++) {
      const a = Math.PI * (0.22 + 0.56 * (i / 30));
      pts.push(new THREE.Vector3(Math.cos(a) * 0.77, 0.62 + Math.sin(a) * 0.64, 0));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.085, 16, false);
  }, []);
  const cupGeo = useMemo(() => {
    // rounded cup profile, turned on a lathe
    const pts: THREE.Vector2[] = [];
    const R = 0.46;
    const D = 0.34;
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.sin(a) * 0.12 + (R - 0.12) * (i / 12), -Math.cos(a) * 0.12 + 0.12));
    }
    pts.push(new THREE.Vector2(R, D - 0.06));
    pts.push(new THREE.Vector2(R - 0.04, D));
    pts.push(new THREE.Vector2(0.001, D));
    const g = new THREE.LatheGeometry(pts, 64);
    g.rotateZ(Math.PI / 2);
    return g;
  }, []);

  useFrame(({ camera, size }, dt) => {
    const k = still ? 1 : 1 - Math.exp(-dt * 5);
    const r = root.current;
    if (r) {
      r.rotation.x = damp(r.rotation.x, angle[0] + (drag.current?.y ?? 0), k);
      r.rotation.y = damp(r.rotation.y, angle[1] + (drag.current?.x ?? 0), k);
    }
    if (band.current) band.current.position.y = damp(band.current.position.y, exploded ? 0.45 : 0, k);
    cups.current.forEach((c, i) => {
      if (!c) return;
      const side = i === 0 ? -1 : 1;
      c.position.x = damp(c.position.x, side * (exploded ? 1.75 : 1.02), k);
      c.rotation.y = damp(c.rotation.y, collar ? side * (Math.PI / 2) : 0, k);
    });
    pads.current.forEach((p, i) => {
      if (!p) return;
      const side = i === 0 ? -1 : 1;
      p.position.x = damp(p.position.x, -side * (exploded ? 0.95 : 0.36), k);
    });
    anchors.current.forEach((a, i) => {
      const el = labels.current?.[i];
      if (!a || !el) return;
      a.getWorldPosition(tmp).project(camera);
      const x = (tmp.x * 0.5 + 0.5) * size.width;
      const y = (-tmp.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      el.style.opacity = tmp.z < 1 ? "1" : "0";
    });
  });

  const metal = <meshStandardMaterial color={colour.shell} metalness={0.55} roughness={0.38} />;
  return (
    <group ref={root} position={[0, -0.25, 0]}>
      <group ref={band}>
        <mesh geometry={bandGeo} castShadow>
          <meshStandardMaterial color={colour.band} metalness={0.1} roughness={0.55} />
        </mesh>
        <mesh geometry={padBandGeo} castShadow>
          <meshStandardMaterial color={colour.soft} roughness={1} />
        </mesh>
        <object3D ref={(o: THREE.Object3D | null) => { if (o) anchors.current[0] = o; }} position={[0, 1.55, 0]} />
      </group>
      {[0, 1].map((i) => {
        const side = i === 0 ? -1 : 1;
        return (
          <group key={i} ref={(g) => { if (g) cups.current[i] = g; }} position={[side * 1.02, 0, 0]}>
            {/* yoke + pivot */}
            <mesh position={[-side * 0.17, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.3, 16]} />
              {metal}
            </mesh>
            <mesh position={[-side * 0.17, 0.58, 0]} castShadow>
              <cylinderGeometry args={[0.075, 0.075, 0.08, 24]} />
              <meshStandardMaterial color={colour.pivot} metalness={0.3} roughness={0.4} />
            </mesh>
            <mesh rotation-z={0} position={[side * 0.02, 0, 0]} geometry={cupGeo} scale={[side, 1, 1]} castShadow>
              {metal}
            </mesh>
            <mesh ref={(m) => { if (m) pads.current[i] = m; }} position={[-side * 0.36, 0, 0]} rotation-y={Math.PI / 2} castShadow>
              <torusGeometry args={[0.33, 0.11, 20, 48]} />
              <meshStandardMaterial color={colour.soft} roughness={1} />
            </mesh>
            <object3D ref={(o: THREE.Object3D | null) => { if (o) anchors.current[i === 1 ? 1 : 2] = o; }} position={i === 1 ? [0.5, -0.55, 0] : [-0.2, 0.78, 0]} />
          </group>
        );
      })}
    </group>
  );
}

export default function AuralOneScene({ colour, angle, exploded, collar, still }: { colour: Colour; angle: [number, number]; exploded: boolean; collar: boolean; still: boolean }) {
  const drag = useRef({ x: 0, y: 0 });
  const labels = useRef<(HTMLElement | null)[]>([]);
  const CALLOUTS = ["Single-tube band", "Lathe-turned cup", "Pivot: folds 90°"];
  const start = useRef<{ x: number; y: number; bx: number; by: number } | null>(null);
  return (
    <div
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => {
        start.current = { x: e.clientX, y: e.clientY, bx: drag.current.x, by: drag.current.y };
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!start.current) return;
        drag.current.x = start.current.bx + (e.clientX - start.current.x) * 0.008;
        drag.current.y = Math.max(-0.8, Math.min(0.8, start.current.by + (e.clientY - start.current.y) * 0.005));
      }}
      onPointerUp={() => (start.current = null)}
    >
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0.4, 5.4], fov: 32 }} frameloop="always" aria-hidden>
        <Headphones colour={colour} exploded={exploded} collar={collar} angle={angle} drag={drag} still={still} labels={labels} />
        <ContactShadows position={[0, -1.15, 0]} opacity={0.35} blur={2.6} scale={8} far={3} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.5} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.4} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
          <Lightformer form="rect" intensity={0.8} color="#ffd9c2" position={[5, 0, -2]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
        </Environment>
        <ambientLight intensity={0.3} />
      </Canvas>
      {CALLOUTS.map((c, i) => (
        <span
          key={c}
          ref={(el) => { labels.current[i] = el; }}
          className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold shadow-[0_8px_20px_-10px_rgba(0,0,0,0.4)]"
          style={i === 2 ? { background: colour.pivot === "#d8d3c9" ? "#2b2a28" : colour.pivot, color: "#fff", opacity: 0 } : { background: "rgba(255,255,255,0.92)", color: "#0b0b0f", opacity: 0 }}
        >
          {c}
        </span>
      ))}
    </div>
  );
}
