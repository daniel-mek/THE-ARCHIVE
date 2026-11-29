'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MetalMaterial, WoodMaterial, LimestoneMaterial } from './SurfaceMaterials';

/** Shallow oak wall relief and a lit collection label give each gallery a considered interior. */
export default function GalleryInterior({ side }: { side: -1 | 1 }) {
  const data = useMemo(() => {
    const pieces: THREE.BufferGeometry[] = [];
    for (const edge of [-1, 1]) for (let i = 0; i < 12; i++) {
      const rib = new RoundedBoxGeometry(.065, 2.65, .10, 1, .012);
      rib.translate(edge * 1.98, 1.65, -12.8 + i * .24);
      pieces.push(rib);
    }
    const ribs = mergeGeometries(pieces)!;
    pieces.forEach(piece => piece.dispose());
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 320;
    const context = canvas.getContext('2d')!;
    context.fillStyle = side === -1 ? '#e2e8d8' : '#e6e0eb';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = side === -1 ? '#426450' : '#655471';
    context.font = '24px Arial';
    context.fillText(side === -1 ? '01  /  SOFTWARE & PRODUCT' : '02  /  MUSIC & SYSTEMS', 70, 85);
    context.font = '54px Arial';
    context.fillText(side === -1 ? 'ApplyOS' : 'THIS IS MUSIC', 68, 175);
    context.font = '22px Arial';
    context.fillText('DANIEL MEKHAIL  /  SELECTED PROJECTS', 70, 250);
    const label = new THREE.CanvasTexture(canvas);
    label.colorSpace = THREE.SRGBColorSpace;
    label.anisotropy = 4;
    return { ribs, label };
  }, [side]);
  useEffect(() => () => { data.ribs.dispose(); data.label.dispose(); }, [data]);

  return <group position={[side * 6, 0, 0]}>
    {/* Low stone skirting and a brass threshold finish the gallery edges. */}
    {[-1,1].map(edge=><mesh key={`skirting-${edge}`} position={[edge*1.997,.10,-9]} receiveShadow><boxGeometry args={[.045,.18,9.5]}/><LimestoneMaterial color="#b8ae97" roughness={.65} scale={.65}/></mesh>)}
    <mesh position={[0,.004,-4.35]} receiveShadow><boxGeometry args={[3.95,.008,.16]}/><MetalMaterial color="#b09a73" roughness={.4} metalness={.65}/></mesh>
    <mesh position={[0,2.25,-13.72]} receiveShadow><boxGeometry args={[3.65,2.9,.045]}/><WoodMaterial color={side===-1?'#a3af96':'#afa18c'} roughness={.8} scale={.35}/></mesh>
    <mesh geometry={data.ribs} castShadow receiveShadow><WoodMaterial color="#bca784" scale={.7} roughness={.65}/></mesh>
    {[-1, 1].map(edge => <group key={edge}>
      <mesh position={[edge * 2.015, 1.65, -11.48]} receiveShadow><boxGeometry args={[.025, 2.8, 3.05]}/><MetalMaterial color="#727d6a" roughness={.6}/></mesh>
      <mesh position={[edge * 1.97, 3.04, -11.48]}><boxGeometry args={[.04, .025, 3.05]}/><meshStandardMaterial color="#fff1d6" emissive="#ffe2b0" emissiveIntensity={.7}/></mesh>
    </group>)}
    <mesh position={[0, 4.08, -13.74]} receiveShadow><boxGeometry args={[3.3, 1.04, .045]}/><meshStandardMaterial map={data.label} roughness={.85}/></mesh>
    <mesh position={[0, 4.72, -11.6]} castShadow><boxGeometry args={[2.7, .065, .18]}/><MetalMaterial color="#7e806d" metalness={.55}/></mesh>
    <mesh position={[0, 4.68, -11.6]}><boxGeometry args={[2.55, .012, .12]}/><meshStandardMaterial color="#ffefd5" emissive="#ffe2b0" emissiveIntensity={1.2}/></mesh>
    <pointLight position={[0, 3.8, -11.7]} color="#ffefd9" intensity={8} distance={6} decay={2}/>
  </group>;
}
