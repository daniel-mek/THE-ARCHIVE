'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MetalMaterial, PlasterMaterial, WoodMaterial } from './SurfaceMaterials';

/** A timber-lined ceiling frames an open central roof lantern, preserving direct sunlight. */
export default function AtriumCanopy() {
  const slats = useMemo(() => {
    const pieces: THREE.BufferGeometry[] = [];
    for (const side of [-1, 1]) for (let i = 0; i < 22; i++) {
      const piece = new RoundedBoxGeometry(.14, .22, 14, 1, .014);
      piece.translate(side * (3.65 + i * .27), 5.88, 1.5);
      pieces.push(piece);
    }
    const geometry = mergeGeometries(pieces)!;
    pieces.forEach(piece => piece.dispose());
    return geometry;
  }, []);
  useEffect(() => () => slats.dispose(), [slats]);
  return <group>
    {[-1, 1].map(side => <group key={side}>
      <mesh position={[side * 6.5, 6.13, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[6, .28, 14]}/><PlasterMaterial color="#d3c4a9"/>
      </mesh>
      <mesh position={[side * 3.45, 6.08, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[.16, .48, 14.3]}/><MetalMaterial color="#3c4941"/>
      </mesh>
      <mesh position={[side * 3.34, 5.93, 1.5]}>
        <boxGeometry args={[.025, .025, 14]}/>
        <meshStandardMaterial color="#e9d7ac" emissive="#ffe0a0" emissiveIntensity={1.1}/>
      </mesh>
      {/* Slender linear pendants define the approach without blocking the workbench. */}
      <group position={[side * 2.7, 4.95, 3.7]}>
        {[-1.3, 1.3].map(z => <mesh key={z} position={[0, .51, z]}>
          <cylinderGeometry args={[.009, .009, 1.02, 6]}/>
          <meshStandardMaterial color="#687166" metalness={.7} roughness={.45}/>
        </mesh>)}
        <mesh castShadow><boxGeometry args={[.12, .1, 3]}/><MetalMaterial color="#9b896a" metalness={.7}/></mesh>
        <mesh position={[0, -.055, 0]}><boxGeometry args={[.085, .025, 2.9]}/>
          <meshStandardMaterial color="#fff2d9" emissive="#ffdfac" emissiveIntensity={1.5}/>
        </mesh>
      </group>
    </group>)}
    <mesh geometry={slats} castShadow receiveShadow><WoodMaterial color="#bba17a" scale={.55} roughness={.72}/></mesh>
    {[2.7, 5.5, 8.5].map(z => <group key={z}>
      <mesh position={[0, 6.28, z]} castShadow receiveShadow>
        <boxGeometry args={[7, .18, .09]}/><MetalMaterial color="#46534a"/>
      </mesh>
      <mesh position={[0, 6.49, z - 1.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.75, 2.6]}/>
        <meshPhysicalMaterial color="#dce9e9" transparent opacity={.08} roughness={.12} side={THREE.DoubleSide} depthWrite={false}/>
      </mesh>
    </group>)}
    <mesh position={[0, 6.08, 8.6]} castShadow receiveShadow>
      <boxGeometry args={[19, .45, .3]}/><PlasterMaterial color="#dfd3bf"/>
    </mesh>
    {/* Flush inlays articulate the arrival floor while leaving circulation unobstructed. */}
    {[-2.5, 2.5].map(x => <mesh key={x} position={[x, .002, 4.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[.018, 4.8]}/><meshStandardMaterial color="#a48c61" metalness={.6} roughness={.5}/>
    </mesh>)}
  </group>;
}
