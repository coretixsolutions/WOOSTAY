"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useTexture, Html } from "@react-three/drei";
import * as THREE from "three";

type Frame = { url: string; title: string };

type Props = {
  frames: Frame[];
  featuredIndex: number;
  onFrameClick: (index: number) => void;
  reduced: boolean;
  isMobile: boolean;
};

function TexturedPlane({
  url,
  position,
  rotation,
  size,
  onClick,
  highlighted,
}: {
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  onClick: () => void;
  highlighted: boolean;
}) {
  const texture = useTexture(url);
  // three.js requires sRGB color space for photographic textures
  // eslint-disable-next-line react-hooks/immutability
  texture.colorSpace = THREE.SRGBColorSpace;
  return (
    <mesh position={position} rotation={rotation} onClick={onClick}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        map={texture}
        roughness={0.6}
        metalness={0.05}
        emissive={
          highlighted ? new THREE.Color("#c9a96e") : new THREE.Color("#000000")
        }
        emissiveIntensity={highlighted ? 0.15 : 0}
      />
    </mesh>
  );
}

function FrameBorder({
  position,
  rotation,
  size,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
}) {
  const [w, h] = size;
  const t = 0.05;
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, h / 2 + t / 2, 0.01]}>
        <boxGeometry args={[w + t * 2, t, 0.02]} />
        <meshStandardMaterial color="#c9a96e" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, -h / 2 - t / 2, 0.01]}>
        <boxGeometry args={[w + t * 2, t, 0.02]} />
        <meshStandardMaterial color="#c9a96e" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-w / 2 - t / 2, 0, 0.01]}>
        <boxGeometry args={[t, h, 0.02]} />
        <meshStandardMaterial color="#c9a96e" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[w / 2 + t / 2, 0, 0.01]}>
        <boxGeometry args={[t, h, 0.02]} />
        <meshStandardMaterial color="#c9a96e" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function SceneContent({ frames, featuredIndex, onFrameClick, reduced }: Props) {
  const urls = useMemo(() => frames.map((f) => f.url), [frames]);
  useTexture.preload(urls);

  const backUrl = frames[0]?.url ?? urls[0];
  const backTexture = useTexture(backUrl);
  // eslint-disable-next-line react-hooks/immutability
  backTexture.colorSpace = THREE.SRGBColorSpace;

  const framePositions = useMemo(() => {
    const count = Math.min(frames.length, 6);
    const radius = 3.2;
    const out: {
      pos: [number, number, number];
      rot: [number, number, number];
    }[] = [];
    for (let i = 0; i < count; i++) {
      const angle = ((i - (count - 1) / 2) * Math.PI) / (count + 1);
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius - 0.5;
      out.push({ pos: [x, 1.2, z], rot: [0, angle, 0] });
    }
    return out;
  }, [frames.length]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} castShadow />
      <pointLight position={[-3, 3, -2]} intensity={0.6} color="#c9a96e" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial
          color="#1a1a22"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, 2.5, -6]} receiveShadow>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial
          map={backTexture}
          roughness={0.7}
          metalness={0.02}
        />
      </mesh>

      <mesh position={[-6, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#0e1a2b" roughness={0.8} />
      </mesh>
      <mesh position={[6, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#0e1a2b" roughness={0.8} />
      </mesh>

      {framePositions.map((fp, i) => {
        const frame = frames[i % frames.length];
        if (!frame) return null;
        const size: [number, number] = [1.6, 1.1];
        return (
          <group key={i}>
            <TexturedPlane
              url={frame.url}
              position={fp.pos}
              rotation={fp.rot}
              size={size}
              onClick={() => onFrameClick(i)}
              highlighted={i === featuredIndex}
            />
            <FrameBorder position={fp.pos} rotation={fp.rot} size={size} />
            <Html
              position={[fp.pos[0], fp.pos[1] - 0.75, fp.pos[2]]}
              rotation={fp.rot}
              transform
              occlude
              distanceFactor={6}
              style={{ pointerEvents: "none" }}
            >
              <div className="bg-midnight/70 text-ivory rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap backdrop-blur">
                {frame.title}
              </div>
            </Html>
          </group>
        );
      })}

      {!reduced && (
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={8}
          maxPolarAngle={Math.PI / 2.1}
        />
      )}
    </>
  );
}

export default function Hotel3DCanvas({
  frames,
  featuredIndex,
  onFrameClick,
  reduced,
  isMobile,
}: Props) {
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        camera={{ position: [0, 2.2, 4.5], fov: 50 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#0e1a2b"]} />
        <Suspense fallback={null}>
          <SceneContent
            frames={frames}
            featuredIndex={featuredIndex}
            onFrameClick={onFrameClick}
            reduced={reduced}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
