'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { MetalMaterial } from './SurfaceMaterials';

/** A shallow brass housing gives the halo real thickness and a recessed diffuser. */
export function PendantHalo() {
  const housing = useMemo(() => new THREE.LatheGeometry([
    [2.5,-.045],[2.5,.06],[2.6,.06],[2.6,-.045],[2.58,-.055],[2.52,-.055],[2.5,-.045],
  ].map(([x,y])=>new THREE.Vector2(x,y)),128),[]);
  useEffect(()=>()=>housing.dispose(),[housing]);
  return <group position={[0,4.9,-2]}>
    <mesh geometry={housing} castShadow receiveShadow><MetalMaterial color="#b5a17b" metalness={.72} roughness={.32}/></mesh>
    <mesh position={[0,-.048,0]} rotation={[Math.PI/2,0,0]}>
      <ringGeometry args={[2.52,2.58,128]}/><meshStandardMaterial color="#fff4df" emissive="#ffe3b8" emissiveIntensity={1.3} side={THREE.DoubleSide}/>
    </mesh>
    {[Math.PI/6,Math.PI*5/6,Math.PI*1.5].map(angle=><group key={angle} position={[Math.cos(angle)*2.55,0,Math.sin(angle)*2.55]}>
      <mesh position={[0,.65,0]}><cylinderGeometry args={[.008,.008,1.2,6]}/><meshStandardMaterial color="#8d9584" metalness={.7} roughness={.5}/></mesh>
      <mesh position={[0,1.23,0]} castShadow><cylinderGeometry args={[.055,.055,.045,16]}/><MetalMaterial color="#797d6b"/></mesh>
    </group>)}
  </group>;
}

/** Downward-facing optics align the visible fixture with the light it emits. */
export function TrackSpot({at,lit}:{at:[number,number,number];lit:boolean}) {
  const target=useMemo(()=>{const object=new THREE.Object3D();object.position.set(0,-5,0);return object},[]);
  return <group position={at}>
    <mesh position={[0,.1,0]} castShadow><boxGeometry args={[.055,.25,.055]}/><MetalMaterial color="#778274" metalness={.6}/></mesh>
    <mesh position={[0,-.08,0]} castShadow><cylinderGeometry args={[.115,.125,.26,32]}/><MetalMaterial color="#6a766b" roughness={.36} metalness={.6}/></mesh>
    <mesh position={[0,-.215,0]} rotation={[Math.PI/2,0,0]}>
      <ringGeometry args={[.084,.123,32]}/><meshStandardMaterial color="#28362f" metalness={.3} roughness={.65} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[0,-.21,0]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[.084,32]}/><meshStandardMaterial color="#ffefd5" emissive="#ffe2b5" emissiveIntensity={1.1} side={THREE.DoubleSide}/></mesh>
    {lit&&<><primitive object={target}/><spotLight position={[0,-.23,0]} target={target} angle={.7} penumbra={1} intensity={3} distance={11} color="#ffe9c8"/></>}
  </group>;
}
