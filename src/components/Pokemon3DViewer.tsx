import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Float, Sparkles, useTexture } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import type * as THREE from 'three';

interface Props {
  imageUrl: string;
  typeAccentColor: string;
}

function Scene({ imageUrl, typeAccentColor }: Props) {
  const texture = useTexture(imageUrl);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state: any) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color={typeAccentColor} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
        <Center>
          <mesh ref={meshRef}>
            <planeGeometry args={[4, 4]} />
            <meshStandardMaterial map={texture} transparent alphaTest={0.5} />
          </mesh>
        </Center>
      </Float>
      <Sparkles count={50} scale={10} size={4} speed={0.4} opacity={0.6} color={typeAccentColor} />
    </>
  );
}

export default function Pokemon3DViewer({ imageUrl, typeAccentColor }: Props) {
  return (
    <div className="h-64 w-full sm:h-80 relative">
      <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center"><div className="size-16 rounded-full skeleton-shimmer" /></div>}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <Scene imageUrl={imageUrl} typeAccentColor={typeAccentColor} />
        </Canvas>
      </Suspense>
    </div>
  );
}
