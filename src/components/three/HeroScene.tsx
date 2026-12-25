import React, { useRef, useMemo, Component, type ReactNode, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isDark: boolean;
  reducedMotion: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to static geometric art
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Sculpture({ isDark, reducedMotion }: SceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const satGroupRef = useRef<THREE.Group>(null);

  const palette = useMemo(
    () =>
      isDark
        ? {
            core: "#243442",
            coreEmissive: "#0d161f",
            cage: "#65BDE5",
            ringPrimary: "#65BDE5",
            ringSecondary: "#64748B",
            ringTertiary: "#3A4E61",
            stone: "#DCE6F0",
            accent: "#65BDE5",
            muted: "#475B6E",
            shadow: "#070b10",
          }
        : {
            core: "#FFFFFF",
            coreEmissive: "#e6eef3",
            cage: "#2696C7",
            ringPrimary: "#2696C7",
            ringSecondary: "#64748B",
            ringTertiary: "#B8C7D4",
            stone: "#263746",
            accent: "#2696C7",
            muted: "#94A3B8",
            shadow: "#263746",
          },
    [isDark]
  );

  // Subtle architectural satellite positions around the orbital planes
  const satellites = useMemo(
    () => [
      { pos: [2.05, 0.28, 0.2] as [number, number, number], size: 0.14, kind: "accent" },
      { pos: [-1.88, -0.55, 0.55] as [number, number, number], size: 0.18, kind: "stone" },
      { pos: [0.45, 1.72, -0.85] as [number, number, number], size: 0.12, kind: "octa" },
      { pos: [-0.45, -1.65, -0.95] as [number, number, number], size: 0.11, kind: "muted" },
      { pos: [1.35, -1.18, 1.05] as [number, number, number], size: 0.085, kind: "accent" },
    ],
    []
  );

  // Generate delicate tick marks / lattice nodes on outer meridian
  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    const radius = 2.48;
    const count = 16;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius * 0.25, Math.sin(a) * radius]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      // Gentle pointer-responsive tilt
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.34;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.06);

      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(t * 0.65) * 0.09;
      }
    }

    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.18;
      coreRef.current.rotation.x += dt * 0.08;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.12;
      cageRef.current.rotation.z += dt * 0.06;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.14;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.11;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x += dt * 0.09;
    }
    if (satGroupRef.current) {
      satGroupRef.current.rotation.y += dt * 0.12;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.15, 0]}>
      {/* Central faceted ceramic icosahedron */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshPhysicalMaterial
          color={palette.core}
          emissive={palette.coreEmissive}
          emissiveIntensity={isDark ? 0.2 : 0.08}
          roughness={isDark ? 0.32 : 0.24}
          metalness={isDark ? 0.25 : 0.05}
          clearcoat={0.55}
          clearcoatRoughness={0.28}
          flatShading
        />
      </mesh>

      {/* Delicate geodesic wireframe shell */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshBasicMaterial
          color={palette.cage}
          wireframe
          transparent
          opacity={isDark ? 0.28 : 0.22}
        />
      </mesh>

      {/* Primary orbital ring — accent */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.2, 0]} castShadow>
        <torusGeometry args={[1.76, 0.022, 24, 128]} />
        <meshStandardMaterial
          color={palette.ringPrimary}
          roughness={0.28}
          metalness={0.62}
        />
      </mesh>

      {/* Secondary orbital ring — brushed slate */}
      <mesh ref={ringBRef} rotation={[-Math.PI * 0.22, Math.PI * 0.32, 0.4]}>
        <torusGeometry args={[2.08, 0.016, 20, 128]} />
        <meshStandardMaterial
          color={palette.ringSecondary}
          roughness={0.42}
          metalness={0.52}
        />
      </mesh>

      {/* Outer architectural meridian ring */}
      <mesh ref={ringCRef} rotation={[Math.PI * 0.46, -0.25, 0.15]}>
        <torusGeometry args={[2.42, 0.009, 16, 128]} />
        <meshStandardMaterial
          color={palette.ringTertiary}
          roughness={0.55}
          metalness={0.3}
          transparent
          opacity={isDark ? 0.7 : 0.85}
        />
      </mesh>

      {/* Minimal satellite solids + equatorial node ticks */}
      <group ref={satGroupRef}>
        {satellites.map((sat, idx) =>
          sat.kind === "octa" ? (
            <mesh key={idx} position={sat.pos} rotation={[0.4, 0.7, 0.2]} castShadow>
              <octahedronGeometry args={[sat.size * 1.15, 0]} />
              <meshStandardMaterial
                color={palette.accent}
                roughness={0.28}
                metalness={0.45}
                flatShading
              />
            </mesh>
          ) : (
            <mesh key={idx} position={sat.pos} castShadow>
              <sphereGeometry args={[sat.size, 28, 28]} />
              <meshStandardMaterial
                color={
                  sat.kind === "accent"
                    ? palette.accent
                    : sat.kind === "stone"
                    ? palette.stone
                    : palette.muted
                }
                roughness={sat.kind === "accent" ? 0.25 : 0.48}
                metalness={sat.kind === "accent" ? 0.4 : 0.2}
              />
            </mesh>
          )
        )}

        {/* Small constellation markers around the outer horizon */}
        {nodes.map((pos, idx) => (
          <mesh key={`node-${idx}`} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.032 : 0.018, 12, 12]} />
            <meshBasicMaterial
              color={idx % 4 === 0 ? palette.accent : palette.muted}
              transparent
              opacity={idx % 4 === 0 ? 0.85 : 0.45}
            />
          </mesh>
        ))}
      </group>

      {/* Soft grounded shadow */}
      <ContactShadows
        position={[0, -2.1, 0]}
        opacity={isDark ? 0.4 : 0.16}
        scale={7}
        blur={2.6}
        far={4}
        color={palette.shadow}
      />
    </group>
  );
}

function GeometricFallback({ isDark }: { isDark: boolean }) {
  const accent = isDark ? "#65BDE5" : "#2696C7";
  const stroke = isDark ? "#334759" : "#CBD5E1";
  const fill = isDark ? "#19232D" : "#FFFFFF";

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 360"
        className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px]"
        fill="none"
      >
        <ellipse
          cx="180"
          cy="180"
          rx="148"
          ry="58"
          transform="rotate(-18 180 180)"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="124"
          ry="74"
          transform="rotate(28 180 180)"
          stroke={accent}
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        <circle cx="180" cy="180" r="88" stroke={stroke} strokeDasharray="4 6" />
        <polygon
          points="180,104 246,142 246,218 180,256 114,218 114,142"
          fill={fill}
          stroke={accent}
          strokeWidth="1.4"
        />
        <path
          d="M180 104 L180 256 M114 142 L246 218 M246 142 L114 218"
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="290" cy="136" r="8" fill={accent} />
        <circle cx="72" cy="214" r="6" fill={isDark ? "#DCE6F0" : "#263746"} />
      </svg>
    </div>
  );
}

export const HeroScene = ({ isDark }: { isDark: boolean }) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);

    // Quick WebGL support check
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!webglReady) {
    return <GeometricFallback isDark={isDark} />;
  }

  return (
    <CanvasErrorBoundary fallback={<GeometricFallback isDark={isDark} />}>
      <div
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        role="img"
        aria-label="Interactive 3D geometric sculpture representing software and data architecture"
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.35, 6.2], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <hemisphereLight
            intensity={isDark ? 0.65 : 0.9}
            color={isDark ? "#b9d7ee" : "#ffffff"}
            groundColor={isDark ? "#111820" : "#dce4ea"}
          />
          <directionalLight
            position={[5, 6, 5]}
            intensity={isDark ? 1.5 : 1.7}
            color={isDark ? "#e2f1ff" : "#fffaf3"}
            castShadow
          />
          <directionalLight
            position={[-5, -2, -4]}
            intensity={isDark ? 0.75 : 0.55}
            color={isDark ? "#65BDE5" : "#8CCAE6"}
          />
          <pointLight
            position={[0, 3, -3]}
            intensity={isDark ? 0.8 : 0.35}
            color={isDark ? "#65BDE5" : "#2696C7"}
          />

          <Sculpture isDark={isDark} reducedMotion={reducedMotion} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            rotateSpeed={0.55}
            minPolarAngle={Math.PI * 0.25}
            maxPolarAngle={Math.PI * 0.75}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};
