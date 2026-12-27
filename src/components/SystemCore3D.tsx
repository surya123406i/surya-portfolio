"use client";

import { Component, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type * as THREE from "three";

export type SystemPhase = "build" | "break" | "analyze" | "secure" | "ship";

function WireframeCore({
  phase,
  stressActive,
}: {
  phase: SystemPhase;
  stressActive: boolean;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const speed = stressActive
      ? 2.2
      : phase === "break"
      ? 1.15
      : phase === "analyze"
      ? 0.8
      : phase === "secure"
      ? 0.35
      : 0.55;

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * speed * 0.45;
      outerRef.current.rotation.x += delta * speed * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * speed * 0.6;
      innerRef.current.rotation.z += delta * speed * 0.25;
      const targetScale = phase === "break" || stressActive ? 1.12 : phase === "secure" ? 0.88 : 1.0;
      innerRef.current.scale.lerp(
        { x: targetScale, y: targetScale, z: targetScale } as THREE.Vector3,
        0.08
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed * 0.35;
    }
  });

  return (
    <group>
      {/* Outer Architectural Geodesic Shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial
          color="#111111"
          wireframe
          transparent
          opacity={phase === "break" || stressActive ? 0.52 : 0.26}
        />
      </mesh>

      {/* Inner Core Node */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.78, 0]} />
        <meshBasicMaterial
          color="#111111"
          wireframe
          transparent
          opacity={phase === "secure" ? 0.92 : 0.65}
        />
      </mesh>

      {/* Equatorial Security Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.82, 0.015, 8, 64]} />
        <meshBasicMaterial
          color="#111111"
          transparent
          opacity={phase === "secure" || phase === "ship" ? 0.75 : 0.32}
        />
      </mesh>
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticSvgFallback({ phase }: { phase: SystemPhase }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 200 200" className="h-44 w-44 text-[#111111]" aria-hidden="true">
        <circle cx="100" cy="100" r="76" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
        <polygon
          points="100,32 160,100 100,168 40,100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="100" cy="100" r={phase === "secure" ? "26" : "34"} fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function SystemCore3D({
  phase,
  stressActive,
}: {
  phase: SystemPhase;
  stressActive: boolean;
}) {
  const [webglReady, setWebglReady] = useState(true);

  if (!webglReady) {
    return <StaticSvgFallback phase={phase} />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticSvgFallback phase={phase} />}>
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            if (!gl.getContext()) setWebglReady(false);
          }}
        >
          <WireframeCore phase={phase} stressActive={stressActive} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            rotateSpeed={0.65}
          />
        </Canvas>
        <span className="pointer-events-none absolute bottom-2 left-3 font-mono text-[10px] text-[#595959]">
          Drag 3D wireframe core
        </span>
      </div>
    </WebGLErrorBoundary>
  );
}
