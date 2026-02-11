import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Environment, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

function TechOrb({ accent = "#00E5FF" }: { accent?: string }) {
  const mat = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        roughness: 0.2,
        metalness: 0.6,
        clearcoat: 0.9,
        transmission: 0.15,
        thickness: 1.2,
        color: new THREE.Color("#0b1220"),
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.15,
      }),
    [accent],
  );

  return (
    <mesh>
      <icosahedronGeometry args={[1, 2]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}

function Ring({ color = "#7CFF4A" }: { color?: string }) {
  return (
    <mesh rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[1.45, 0.045, 24, 140]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.35}
        metalness={0.8}
        roughness={0.25}
      />
    </mesh>
  );
}

function Nodes() {
  const points = React.useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 120; i++) {
      const v = new THREE.Vector3(
        THREE.MathUtils.randFloatSpread(8),
        THREE.MathUtils.randFloatSpread(4),
        THREE.MathUtils.randFloatSpread(6),
      );
      pts.push(v);
    }
    return pts;
  }, []);

  const geo = React.useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    return g;
  }, [points]);

  return (
    <points geometry={geo}>
      <pointsMaterial size={0.035} color="#00E5FF" sizeAttenuation opacity={0.65} transparent />
    </points>
  );
}

function Globe() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.05, 64, 64]} />
        <meshStandardMaterial
          color="#0b1220"
          roughness={0.25}
          metalness={0.25}
          emissive="#00E5FF"
          emissiveIntensity={0.08}
        />
      </mesh>
      <mesh>
        <torusKnotGeometry args={[0.78, 0.09, 220, 18]} />
        <meshStandardMaterial
          color="#7CFF4A"
          roughness={0.2}
          metalness={0.7}
          emissive="#7CFF4A"
          emissiveIntensity={0.12}
        />
      </mesh>
    </group>
  );
}

function Devices() {
  return (
    <group position={[0, -0.2, 0]}>
      {/* laptop */}
      <group position={[-0.9, 0, 0]} rotation={[0.05, 0.5, 0]}>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[1.2, 0.78, 0.06]} />
          <meshStandardMaterial color="#0f1a2e" metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.15, 0.18]} rotation={[Math.PI / 2.3, 0, 0]}>
          <boxGeometry args={[1.25, 0.9, 0.06]} />
          <meshStandardMaterial color="#0b1220" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.28, 0.035]}>
          <planeGeometry args={[1.08, 0.64]} />
          <meshStandardMaterial
            color="#07101d"
            emissive="#00E5FF"
            emissiveIntensity={0.12}
          />
        </mesh>
      </group>

      {/* phone */}
      <group position={[1.1, 0.1, 0]} rotation={[0.05, -0.4, 0.02]}>
        <mesh>
          <boxGeometry args={[0.48, 0.96, 0.08]} />
          <meshStandardMaterial color="#0b1220" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.4, 0.82]} />
          <meshStandardMaterial color="#07101d" emissive="#7CFF4A" emissiveIntensity={0.10} />
        </mesh>
      </group>
    </group>
  );
}

type ScenesProps = {
  variant: "hero" | "globe" | "devices";
  className?: string;
  "data-testid"?: string;
};

export default function Scenes({ variant, className, "data-testid": testId }: ScenesProps) {
  const camera =
    variant === "hero"
      ? { position: [0, 0.2, 4.2] as [number, number, number], fov: 50 }
      : variant === "globe"
        ? { position: [0, 0.1, 3.2] as [number, number, number], fov: 50 }
        : { position: [0, 0.4, 4.0] as [number, number, number], fov: 50 };

  return (
    <div className={cn("relative", className)} data-testid={testId}>
      <Canvas
        dpr={[1, 1.6]}
        camera={camera}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 3]} intensity={1.4} />
        <pointLight position={[-3, -1, 2]} intensity={0.8} color={"#00E5FF"} />

        <Stars radius={60} depth={30} count={900} factor={3} saturation={0} fade speed={0.9} />

        {variant === "hero" ? (
          <>
            <Float speed={1.2} rotationIntensity={0.55} floatIntensity={0.75}>
              <group position={[-1.35, 0.25, 0]}>
                <TechOrb />
                <Ring />
              </group>
            </Float>

            <Float speed={1.45} rotationIntensity={0.75} floatIntensity={0.9}>
              <group position={[1.35, -0.2, -0.4]} scale={0.9}>
                <TechOrb accent="#7CFF4A" />
                <Ring color="#00E5FF" />
              </group>
            </Float>

            <Float speed={1.05} rotationIntensity={0.45} floatIntensity={0.7}>
              <group position={[0.1, -0.55, -0.8]} scale={0.65}>
                <Globe />
              </group>
            </Float>

            <Nodes />
          </>
        ) : variant === "globe" ? (
          <>
            <Float speed={1.1} rotationIntensity={0.55} floatIntensity={0.65}>
              <Globe />
            </Float>
            <Nodes />
            <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.55} />
          </>
        ) : (
          <>
            <Float speed={1.05} rotationIntensity={0.45} floatIntensity={0.45}>
              <Devices />
            </Float>
            <Nodes />
            <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.35} />
          </>
        )}

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
