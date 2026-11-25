'use client';

import { useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { LimestoneMaterial } from './SurfaceMaterials';

/** A physical interpretation of music discovery; decorative, not a product screenshot. */
export default function MusicSculpture() {
  const grooves = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#27312f';
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.strokeStyle = '#3c4742';
    ctx.lineWidth = 1;
    for (let radius = 180; radius < 505; radius += 4) {
      ctx.beginPath();
      ctx.arc(512, 512, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);
  useEffect(() => () => grooves.dispose(), [grooves]);

  return <group>
    <RoundedBox args={[2.9, .14, 1.5]} position={[0, .09, 0]} radius={.035} receiveShadow castShadow>
      <meshStandardMaterial color="#343b35" metalness={.45} roughness={.5}/>
    </RoundedBox>
    <RoundedBox args={[2.75, .85, 1.36]} position={[0, .57, 0]} radius={.045} receiveShadow castShadow>
      <LimestoneMaterial color="#ddd5c1"/>
    </RoundedBox>
    <RoundedBox args={[2.8, .06, 1.4]} position={[0, 1.025, 0]} radius={.018} receiveShadow castShadow>
      <meshStandardMaterial color="#ac956c" metalness={.72} roughness={.38}/>
    </RoundedBox>
    <mesh position={[0, 1.42, -.13]} castShadow>
      <boxGeometry args={[.09, .75, .09]}/>
      <meshStandardMaterial color="#948467" metalness={.8} roughness={.3}/>
    </mesh>
    <group position={[0, 2.26, 0]} rotation={[-.08, -.16, -.08]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.07, 1.07, .075, 128]}/>
        <meshPhysicalMaterial color="#1e2928" metalness={.4} roughness={.32} clearcoat={.35} clearcoatRoughness={.28}/>
      </mesh>
      <mesh position={[0, 0, .039]}>
        <circleGeometry args={[1.065, 128]}/>
        <meshStandardMaterial map={grooves} metalness={.25} roughness={.44}/>
      </mesh>
      <mesh position={[0, 0, .045]}>
        <circleGeometry args={[.35, 64]}/>
        <meshStandardMaterial color="#8d85b1" roughness={.8}/>
      </mesh>
      <mesh position={[0, 0, .05]}>
        <ringGeometry args={[.235, .245, 64]}/>
        <meshStandardMaterial color="#e3dcc4" roughness={.7}/>
      </mesh>
      <mesh position={[0, 0, .064]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[.035, .035, .035, 24]}/>
        <meshStandardMaterial color="#c6b38e" metalness={.85} roughness={.25}/>
      </mesh>
    </group>
    {/* A quiet, stationary waveform engraved across the plinth face. */}
    {Array.from({ length: 25 }, (_, i) => {
      const height = .045 + Math.pow(Math.sin(i * .71), 2) * .18;
      return <mesh key={i} position={[(i - 12) * .079, .85, .684]}>
        <boxGeometry args={[.016, height, .008]}/>
        <meshStandardMaterial color="#70674f" metalness={.5} roughness={.55}/>
      </mesh>;
    })}
  </group>;
}
