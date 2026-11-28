'use client';

import { RoundedBox } from '@react-three/drei';
import { MetalMaterial, WoodMaterial } from './SurfaceMaterials';

/** Separate cushions, a rounded oak apron, and recessed feet keep the seat grounded. */
export default function GallerySeating({ at, rotation = 0 }: { at: [number, number, number]; rotation?: number }) {
  return <group position={at} rotation={[0, rotation, 0]}>
    <RoundedBox args={[3.04, .13, .84]} radius={.045} position={[0, .52, 0]} castShadow receiveShadow>
      <WoodMaterial color="#b29a73" scale={1.1} roughness={.6}/>
    </RoundedBox>
    {[-1.13, 1.13].map(x => <group key={x} position={[x, 0, 0]}>
      {[-.27, .27].map(z => <mesh key={z} position={[0, .255, z]} rotation={[0, 0, x > 0 ? -.07 : .07]} castShadow receiveShadow>
        <boxGeometry args={[.075, .49, .075]}/><MetalMaterial color="#5d685d" metalness={.55} roughness={.4}/>
      </mesh>)}
      <mesh position={[0, .09, 0]} castShadow><boxGeometry args={[.075, .065, .65]}/><MetalMaterial color="#5d685d" metalness={.55}/></mesh>
    </group>)}
    {[-.99, 0, .99].map(x => <group key={x} position={[x, 0, 0]}>
      <RoundedBox args={[.97, .17, .78]} radius={.055} smoothness={3} position={[0, .66, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#51786e" roughness={.88} sheen={.7} sheenColor="#b2c3a4" sheenRoughness={.85}/>
      </RoundedBox>
      <RoundedBox args={[.975, .018, .785]} radius={.008} position={[0, .61, 0]} castShadow>
        <meshStandardMaterial color="#77978a" roughness={.9}/>
      </RoundedBox>
    </group>)}
  </group>;
}
