import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { reduced } from "../lib/motion";

/* -------------------------------------------------------------------------- */
/*  Shared canvas: WebGL detection, viewport-aware rendering, poster fallback   */
/* -------------------------------------------------------------------------- */

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

const isSmall = () => (typeof window !== "undefined" ? window.innerWidth < 768 : false);

export function SceneCanvas({
  children,
  className = "",
  camera = { position: [0, 0.4, 7.6] as [number, number, number], fov: 34 },
  poster,
  alt = "",
}: {
  children: React.ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  poster?: string;
  alt?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [ok] = useState(webglOk);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className}>
      {ok ? (
        inView ? (
          <Canvas
            frameloop="always"
            dpr={[1, isSmall() ? 1.5 : 1.8]}
            camera={camera}
            gl={{ antialias: !isSmall(), alpha: true, powerPreference: "high-performance" }}
            style={{ width: "100%", height: "100%" }}
          >
            {children}
          </Canvas>
        ) : null
      ) : (
        poster && <img src={poster} alt={alt} className="h-full w-full object-cover opacity-70" />
      )}
    </div>
  );
}

/** Keeps the subject fully framed across portrait phones and wide desktops. */
function CameraRig({ baseZ, y = 0.3 }: { baseZ: number; y?: number }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const z = aspect < 0.9 ? baseZ * 1.75 : aspect < 1.35 ? baseZ * 1.28 : baseZ;
    camera.position.set(0, y, z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, baseZ, y]);
  return null;
}

/* -------------------------------------------------------------------------- */
/*  HERO — the AMANI architectural structure                                   */
/* -------------------------------------------------------------------------- */

type PieceDef = { p: [number, number, number]; s: [number, number, number]; gold?: boolean; ry?: number; d: number };

const PIECES: PieceDef[] = [
  { p: [-1.9, -1.25, 0.15], s: [0.44, 2.5, 0.44], d: 0.1 },
  { p: [-0.65, -1.0, -0.35], s: [0.44, 3.0, 0.44], d: 0.22 },
  { p: [0.7, -1.15, 0.3], s: [0.44, 2.7, 0.44], d: 0.34 },
  { p: [1.95, -0.9, -0.2], s: [0.44, 3.2, 0.44], d: 0.46 },
  { p: [0, 0.55, 0], s: [4.7, 0.3, 0.55], d: 0.6 },
  { p: [-0.5, -0.15, 0.1], s: [3.4, 0.26, 0.5], d: 0.72 },
  { p: [-1.15, 1.35, 0.15], s: [1.7, 0.26, 1.7], d: 0.84 },
  { p: [1.1, 1.7, -0.2], s: [1.15, 0.26, 1.15], d: 0.96 },
  { p: [0, 2.5, 0], s: [0.66, 0.66, 0.66], gold: true, ry: Math.PI / 4, d: 1.1 },
  { p: [0, 1.5, 0.05], s: [2.6, 0.12, 0.12], gold: true, d: 1.22 },
];

function Piece({ def }: { def: PieceDef }) {
  const ref = useRef<THREE.Group>(null);
  const { p, s, gold, ry = 0, d } = def;

  const geo = useMemo(() => new THREE.BoxGeometry(s[0], s[1], s[2]), [s]);
  const edge = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);
  useEffect(() => () => {
    geo.dispose();
    edge.dispose();
  }, [geo, edge]);

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = reduced() ? 1 : THREE.MathUtils.clamp((clock.getElapsedTime() - 1.15 - d) / 1.05, 0, 1);
    const e = 1 - Math.pow(1 - t, 4);
    g.scale.setScalar(0.02 + e * 0.98);
    g.position.set(p[0], p[1] + (1 - e) * -1.6, p[2]);
    g.rotation.y = ry + (1 - e) * 0.7;
  });

  return (
    <group ref={ref} position={p}>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={gold ? "#C5A46D" : "#191d25"}
          metalness={gold ? 0.95 : 0.78}
          roughness={gold ? 0.22 : 0.36}
        />
      </mesh>
      <lineSegments geometry={edge}>
        <lineBasicMaterial color={gold ? "#F6F3EC" : "#C5A46D"} transparent opacity={gold ? 0.55 : 0.32} />
      </lineSegments>
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => {
    const arr: { pos: [number, number, number]; rot: number; scale: number }[] = [];
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr.push({
        pos: [r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.6, r * Math.sin(phi) * Math.sin(theta)],
        rot: Math.random() * Math.PI,
        scale: 0.012 + Math.random() * 0.035,
      });
    }
    return arr;
  }, [count]);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    data.forEach((d, i) => {
      dummy.position.set(...d.pos);
      dummy.rotation.set(d.rot, d.rot * 1.3, 0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [data]);

  useFrame(({ clock }) => {
    if (ref.current && !reduced()) ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <instancedMesh ref={ref} args={[undefined as never, undefined as never, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#C5A46D" metalness={0.9} roughness={0.3} emissive="#3a2f1c" emissiveIntensity={0.35} />
    </instancedMesh>
  );
}

function Structure() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      const tx = pointer.y * 0.16;
      const ty = pointer.x * 0.3 + (reduced() ? 0 : Math.sin(t * 0.18) * 0.12);
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.045;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.045;
      group.current.position.y = reduced() ? 0 : Math.sin(t * 0.5) * 0.06;
    }
    if (ring.current && !reduced()) {
      ring.current.rotation.y = t * 0.22;
      ring.current.rotation.x = Math.sin(t * 0.3) * 0.25;
    }
  });

  const orbiters = useMemo(
    () =>
      [
        { r: 3.1, y: 1.1, size: 0.3, speed: 0.28 },
        { r: 3.6, y: -0.9, size: 0.22, speed: -0.2 },
        { r: 2.7, y: 2.2, size: 0.16, speed: 0.36 },
      ].map((o) => ({ ...o, angle: Math.random() * Math.PI * 2 })),
    [],
  );

  return (
    <>
      <CameraRig baseZ={8.2} />
      <group ref={group}>
        {PIECES.map((p, i) => (
          <Piece key={i} def={p} />
        ))}
        <Particles count={isSmall() ? 90 : 260} />
        <group ref={ring}>
          {orbiters.map((o, i) => (
            <Floaty key={i} {...o} />
          ))}
        </group>
      </group>

      <ambientLight intensity={0.55} color="#8fa7c9" />
      <directionalLight position={[6, 7, 4]} intensity={2.4} color="#eaf1ff" />
      <spotLight position={[-5.5, 4, 3]} angle={0.6} penumbra={0.9} intensity={90} distance={26} color="#C5A46D" />
      <pointLight position={[0, -2.5, -5]} intensity={45} distance={22} color="#254D91" />
      <fog attach="fog" args={["#101114", 9, 22]} />
    </>
  );
}

function Floaty({ r, y, size, speed, angle }: { r: number; y: number; size: number; speed: number; angle: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const a = useRef(angle);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    if (!reduced()) a.current += speed * 0.016;
    m.position.set(Math.cos(a.current) * r, y + Math.sin(clock.getElapsedTime() * 0.6 + angle) * 0.2, Math.sin(a.current) * r);
    m.rotation.x += 0.004;
    m.rotation.y += 0.006;
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color="#C5A46D" metalness={0.95} roughness={0.25} />
    </mesh>
  );
}

export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [0, 0.3, 8.2], fov: 34 }}
      poster="images/hero.jpg"
      alt="Architectural presentation model of the AMANI structure"
    >
      <Structure />
    </SceneCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/*  GLOBE — strategic expansion roadmap                                        */
/* -------------------------------------------------------------------------- */

export type MarkerDef = { id: string; name: string; lat: number; lon: number; note: string };

const toVec = (lat: number, lon: number, r = 1.01) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
};

function GlobeBody({
  regions,
  selected,
  onSelect,
}: {
  regions: MarkerDef[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const alignUntil = useRef(0);
  const hover = useRef(false);

  const count = isSmall() ? 700 : 1600;
  const points = useMemo(() => {
    const arr: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const v = new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius).multiplyScalar(1.008);
      arr.push(v.x, v.y, v.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    return g;
  }, [count]);

  const arcs = useMemo(() => {
    const origin = toVec(31.5, 74.3, 1.02);
    return regions
      .filter((r) => !(r.lat === 31.5 && r.lon === 74.3))
      .map((r) => {
        const dest = toVec(r.lat, r.lon, 1.02);
        const mid = origin.clone().add(dest).multiplyScalar(0.5).normalize().multiplyScalar(1.32);
        const curve = new THREE.QuadraticBezierCurve3(origin, mid, dest);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(60));
        const mat = new THREE.LineBasicMaterial({ color: "#C5A46D", transparent: true, opacity: 0.35 });
        return { id: r.id, line: new THREE.Line(geo, mat) };
      });
  }, [regions]);

  useEffect(
    () => () => {
      points.dispose();
      arcs.forEach((a) => {
        a.line.geometry.dispose();
        (a.line.material as THREE.Material).dispose();
      });
    },
    [points, arcs],
  );

  const target = useMemo(() => {
    const sel = regions.find((r) => r.id === selected) || regions[0];
    const v = toVec(sel.lat, sel.lon, 1);
    return Math.atan2(-v.x, v.z);
  }, [regions, selected]);

  useEffect(() => {
    alignUntil.current = performance.now() + 3400;
  }, [target]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    if (reduced()) {
      g.rotation.y = target;
    } else if (hover.current || performance.now() < alignUntil.current) {
      g.rotation.y += (target - g.rotation.y) * Math.min(1, dt * 3.4);
    } else {
      g.rotation.y += dt * 0.05;
    }
    g.rotation.x = Math.sin(clock.getElapsedTime() * 0.15) * 0.06;
    arcs.forEach((a) => {
      (a.line.material as THREE.LineBasicMaterial).opacity = a.id === selected ? 0.85 : 0.16;
    });
  });

  return (
    <group ref={group} onPointerOver={() => (hover.current = true)} onPointerOut={() => (hover.current = false)}>
      <mesh>
        <sphereGeometry args={[0.995, 64, 48]} />
        <meshStandardMaterial color="#0d1524" roughness={0.92} metalness={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.002, 32, 24]} />
        <meshBasicMaterial color="#254D91" wireframe transparent opacity={0.16} />
      </mesh>
      <points geometry={points}>
        <pointsMaterial size={0.016} color="#D9DCE2" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
      </points>

      {arcs.map((a) => (
        <primitive key={a.id} object={a.line} />
      ))}

      {regions.map((r) => (
        <Marker key={r.id} region={r} selected={r.id === selected} onSelect={onSelect} />
      ))}
    </group>
  );
}

function Marker({
  region,
  selected,
  onSelect,
}: {
  region: MarkerDef;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const pos = useMemo(() => toVec(region.lat, region.lon, 1.02), [region]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g || reduced()) return;
    const pulse = selected ? 1 + Math.sin(clock.getElapsedTime() * 3) * 0.18 : 1;
    g.scale.setScalar(pulse);
  });

  return (
    <group ref={group} position={pos}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(region.id);
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      >
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color={selected ? "#F6F3EC" : "#C5A46D"} emissive="#C5A46D" emissiveIntensity={selected ? 0.9 : 0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshBasicMaterial color="#C5A46D" transparent opacity={selected ? 0.28 : 0.1} />
      </mesh>
    </group>
  );
}

export function GlobeScene({
  regions,
  selected,
  onSelect,
  className = "",
}: {
  regions: MarkerDef[];
  selected: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0.2, 3.2], fov: 40 }}>
      <ambientLight intensity={0.7} color="#8fa7c9" />
      <directionalLight position={[4, 3, 5]} intensity={2.2} color="#eaf1ff" />
      <spotLight position={[-4, 2, 2]} angle={0.7} penumbra={1} intensity={40} color="#C5A46D" distance={14} />
      <GlobeBody regions={regions} selected={selected} onSelect={onSelect} />
    </SceneCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/*  404 — an unmoored architectural fragment                                    */
/* -------------------------------------------------------------------------- */

function Fragment() {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!g.current) return;
    const t = clock.getElapsedTime();
    if (!reduced()) {
      g.current.rotation.y = t * 0.25 + pointer.x * 0.4;
      g.current.rotation.x = Math.sin(t * 0.4) * 0.2 + pointer.y * 0.2;
      g.current.position.y = Math.sin(t * 0.7) * 0.12;
    }
  });
  const bits: { p: [number, number, number]; s: [number, number, number]; gold?: boolean }[] = [
    { p: [0, 0, 0], s: [2.4, 0.24, 0.24] },
    { p: [-0.7, 0.75, 0.2], s: [0.24, 1.6, 0.24] },
    { p: [0.75, -0.6, -0.2], s: [0.24, 1.4, 0.24] },
    { p: [0.2, 1.35, -0.1], s: [1.3, 0.2, 1.3], gold: true },
    { p: [-0.4, -1.3, 0.15], s: [0.9, 0.2, 0.9], gold: true },
    { p: [0, 0, 0], s: [0.5, 0.5, 0.5], gold: true },
  ];
  return (
    <group ref={g}>
      <CameraRig baseZ={5.4} y={0} />
      {bits.map((b, i) => (
        <mesh key={i} position={b.p}>
          <boxGeometry args={b.s} />
          <meshStandardMaterial
            color={b.gold ? "#C5A46D" : "#1a1e26"}
            metalness={b.gold ? 0.95 : 0.75}
            roughness={b.gold ? 0.22 : 0.4}
          />
        </mesh>
      ))}
      <ambientLight intensity={0.6} color="#8fa7c9" />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color="#eaf1ff" />
      <spotLight position={[-3, 2, 3]} angle={0.7} penumbra={1} intensity={70} color="#C5A46D" distance={16} />
    </group>
  );
}

export function Object404({ className = "" }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 5.2], fov: 38 }}>
      <Fragment />
    </SceneCanvas>
  );
}
