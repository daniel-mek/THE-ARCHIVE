'use client';
import { Canvas } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import CameraRig from './CameraRig';
import Workbench from './Workbench';
import Daylight from './Daylight';
import ArchitecturalShell from './ArchitecturalShell';
import SceneFinish from './SceneFinish';
import { LimestoneMaterial, MetalMaterial, PlasterMaterial, WoodMaterial } from './SurfaceMaterials';
import BotanicalPlanters from './BotanicalPlanters';
import { ArchiveWall } from './MuseumDetails';
import GalleryArt from './GalleryArt';
import GalleryInterior from './GalleryInterior';
import AtriumCanopy from './AtriumCanopy';
import { clamp, dragOffset, wheelDistance, type Exploration } from '../lib/camera-motion';

type Props = { room:string; reduced:boolean; onNavigate:(room:string)=>void; onSafety:()=>void; onProject:()=>void; onCapstone:()=>void; onDirectory:()=>void; onAbout:()=>void; onFail:()=>void };
type V3=[number,number,number];
const stone='#dedbcf';
function Box({at,size,color=stone,rotation=[0,0,0]}:{at:V3;size:V3;color?:string;rotation?:V3}) {return <mesh position={at} rotation={rotation} castShadow receiveShadow><boxGeometry args={size}/>{[stone,'#a7bc9b','#c7bda5'].includes(color)?<PlasterMaterial color={color}/>:<meshStandardMaterial color={color} roughness={.46} metalness={.12}/>}</mesh>}
function Sign({at,children,onClick,kind='small',rotation=[0,0,0]}:{at:V3;children:React.ReactNode;onClick?:()=>void;kind?:string;rotation?:V3}){const [ready,setReady]=useState(false);useEffect(()=>{const frame=requestAnimationFrame(()=>setReady(true));return()=>cancelAnimationFrame(frame)},[]);if(!ready)return null;return <Html wrapperClass="spatial-anchor" position={at} rotation={rotation} occlude transform scale={kind==='welcome'?.65:kind.includes('exhibit-caption')?.45:kind==='plaque'?.5:kind==='phone'?.5:kind==='screen'?.52:kind.startsWith('door')?.75:.65} distanceFactor={5} zIndexRange={[50,0]}><>{onClick?<button className={`spatial-sign ${kind}`} onClick={e=>{e.stopPropagation();onClick()}}>{children}</button>:<div className={`spatial-sign ${kind}`}>{children}</div>}</></Html>}
function Lamp({at,lit}:{at:V3;lit:boolean}) {
  const target=useMemo(()=>{const o=new THREE.Object3D();o.position.set(0,-5,0);return o},[]);
  return <group position={at}>
    <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.12,.14,.28,16]}/><meshStandardMaterial color="#8e9eb2" metalness={.65} roughness={.3}/></mesh>
    <mesh position={[0,0,.145]}><circleGeometry args={[.1,16]}/><meshStandardMaterial color="#ffe2a5" emissive="#ffe2a5" emissiveIntensity={1.5}/></mesh>
    {lit&&<><primitive object={target}/><spotLight position={[0,-.2,0]} target={target} angle={.7} penumbra={1} intensity={3} distance={11} color="#ffe2a5"/></>}
  </group>;
}
function Bench({at,rotation=0}:{at:V3;rotation?:number}){return <group position={at} rotation={[0,rotation,0]}><RoundedBox args={[3,.2,.8]} radius={.06} position={[0,.65,0]} castShadow receiveShadow><meshStandardMaterial color="#476d66" roughness={.8}/></RoundedBox>{[-1.1,1.1].map(x=><Box key={x} at={[x,.3,0]} size={[.12,.6,.6]} color="#424d43"/>)}{[-.22,0,.22].map(z=><Box key={z} at={[0,.76,z]} size={[2.9,.015,.012]} color="#31504a"/>)}</group>}
function Gallery({side,p,arrived}:{side:-1|1;p:Props;arrived:boolean}) {
  const x=side*6;
  const isJob=side===-1;
  const room=isJob?'jobscout':'systems';
  const active=p.room===room&&arrived;
  const showDoor=p.room==='atrium'&&arrived;
  return <group>
    <GalleryInterior side={side}/>
    <Box at={[x-2.2,3,-9]} size={[.35,6,11]}/>
    <Box at={[x+2.2,3,-9]} size={[.35,6,11]}/>
    <Box at={[x,3,-14]} size={[4.7,6,.4]} color={isJob?'#a7bc9b':'#c7bda5'}/>
    <Box at={[x,5.6,-9]} size={[4.6,.3,10]}/>
    <Box at={[x,4.7,-4.5]} size={[4.5,.7,.5]} color="#586558"/>
    {[-2.05,2.05].map(offset=><mesh key={offset} position={[x+offset,2.3,-4.26]} castShadow receiveShadow><boxGeometry args={[.11,4.5,.12]}/><WoodMaterial color="#bca27d" scale={.8}/></mesh>)}
    <mesh position={[x,4.34,-4.19]} castShadow><boxGeometry args={[4.25,.035,.07]}/><MetalMaterial color="#a89670" metalness={.65}/></mesh>
    <Box at={[x,4.24,-4.2]} size={[4.2,.04,.06]} color={isJob?'#45ac8b':'#9a73df'}/>
    {showDoor&&<Sign at={[x,3.6,-4.18]} onClick={()=>p.onNavigate(room)} kind={isJob?'door applyos-door':'door music-door'}>
      <small>{isJob?'01 · Software & product':'02 · Music & systems'}</small>
      <strong>{isJob?'ApplyOS':'THIS IS MUSIC'} <span>↗</span></strong>
    </Sign>}
    <group position={[x,1.3,-9.7]} onClick={e=>{if(e.delta<6){if(active){if(isJob)p.onProject();else p.onCapstone()}else p.onNavigate(room)}}}>
      <RoundedBox args={[2.8,.85,1.35]} radius={.04} position={[0,-.78,0]} castShadow receiveShadow><LimestoneMaterial color="#d8d2c0" roughness={.65} scale={1.5}/></RoundedBox>
      <Box at={[0,-1.22,0]} size={[2.5,.08,1.1]} color="#485247"/>
      <mesh position={[0,-.34,0]} castShadow><boxGeometry args={[2.85,.035,1.4]}/><MetalMaterial color="#9e9c89" metalness={.55}/></mesh>
      <RoundedBox args={[2.88,1.78,.12]} radius={.04} position={[0,.75,0]} castShadow receiveShadow><MetalMaterial color="#4a5651" roughness={.35} metalness={.6}/></RoundedBox>
      <Box at={[0,-.2,.25]} size={[.2,.5,.3]} color="#a7b5c8"/>
      <Sign at={[0,.75,.1]} onClick={active?(isJob?p.onProject:p.onCapstone):()=>p.onNavigate(room)} kind="screen">
        <img className="exhibit-ui-thumb" src={isJob?'/exhibits/applyos/login.png':'/exhibits/music/home-preview.jpg'} alt={isJob?'ApplyOS sign-in interface':'THIS IS MUSIC home interface — read-only project preview'}/>

      </Sign>
    </group>
    <pointLight position={[x,3,-10]} intensity={3} color={isJob?'#b9f0d9':'#d7c1ff'} distance={9}/>
    <Bench at={[x,0,-12.4]}/>
    {active&&<Sign at={[x-.65,1,-8.2]} kind={`exhibit-caption ${isJob?'applyos-caption':'music-caption'}`} onClick={isJob?p.onProject:p.onCapstone}>
      <small>{isJob?'01 / SOFTWARE & PRODUCT':'02 / DISTRIBUTED SYSTEMS'}</small>
      <strong>{isJob?'ApplyOS':'THIS IS MUSIC'} ↗</strong>
      <span>{isJob?'Job discovery, thoughtfully organized.':'Music discovery. Connected services.'}</span>
      <em>Explore the project</em>
    </Sign>}
    {active&&<Sign at={[x+1.25,.72,-7.4]} onClick={()=>p.onNavigate('atrium')} kind="return"><span>← Return to atrium</span></Sign>}
  </group>;
}
function SafetyGallery({p,arrived}:{p:Props;arrived:boolean}) {
  const active=p.room==='safety'&&arrived;
  return <group>
    <RoundedBox args={[5.3,.85,1.25]} radius={.035} position={[0,.45,-13.25]} castShadow receiveShadow><PlasterMaterial color="#cbc7b9"/></RoundedBox>
    <Box at={[0,.9,-13.25]} size={[5.4,.055,1.3]} color="#80785f"/>
    {active&&<>
    <RoundedBox args={[1.65,3.4,.15]} radius={.12} position={[-1.25,2.65,-13.2]} castShadow receiveShadow><meshStandardMaterial color="#343b43" metalness={.55} roughness={.38}/></RoundedBox>
    <Sign at={[-1.25,2.65,-13.1]} kind="phone" onClick={p.onSafety}>
      <img src="/exhibits/safety/home.png" alt="SafetyLocator original mobile app preview"/>
    </Sign>
    </>}
    {p.room==='atrium'&&arrived&&<Sign at={[1.25,3.3,-12.6]} kind="door safety-door" onClick={()=>p.onNavigate('safety')}><small>03 · Senior capstone</small><strong>SafetyLocator <span>↗</span></strong></Sign>}
    {active&&<>
      <Sign at={[1.25,2.7,-12.6]} kind="small safety-caption" onClick={p.onSafety}><small>03 / NJIT SENIOR CAPSTONE</small><strong>SafetyLocator ↗</strong><span>Mobile safety · Quality assurance</span><em>Explore the project</em></Sign>
      <Sign at={[1.25,1.5,-12.6]} kind="return" onClick={()=>p.onNavigate('atrium')}><span>← Return to atrium</span></Sign>
    </>}
  </group>;
}
function Scene(p:Props&{explore:React.RefObject<Exploration>}){const [arrivedRoom,setArrivedRoom]=useState<string|null>(null);const arrived=arrivedRoom===p.room;return <><Daylight/><ArchitecturalShell/><AtriumCanopy/><ArchiveWall/><BotanicalPlanters/><GalleryArt side={-1}/><GalleryArt side={1}/><CameraRig room={p.room} reduced={p.reduced} explore={p.explore} onSettledChange={setArrivedRoom}/><Workbench reduced={p.reduced} showLabels={p.room==='workbench'&&arrived} showApproach={p.room==='atrium'&&arrived} onApproach={()=>p.onNavigate('workbench')} onProject={()=>p.onNavigate('jobscout')} onSystems={()=>p.onNavigate('systems')} onSafety={()=>p.onNavigate('safety')}/><SafetyGallery p={p} arrived={arrived}/><Gallery side={-1} p={p} arrived={arrived}/><Gallery side={1} p={p} arrived={arrived}/><Bench at={[-5.7,0,2.5]}/><Bench at={[5.7,0,2.5]}/>
{/* Suspended halo, mezzanine rails and gallery track lighting. */}
<group position={[0,4.9,-2]}><mesh rotation={[Math.PI/2,0,0]} castShadow><torusGeometry args={[2.55,.045,12,128]}/><meshStandardMaterial color="#77694f" metalness={.75} roughness={.3}/></mesh><mesh position={[0,-.035,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[2.55,.012,8,128]}/><meshStandardMaterial color="#fff0d1" emissive="#ffdfac" emissiveIntensity={1.2}/></mesh></group>{[-2.1,2.1].map(x=><Box key={x} at={[x,5.5,-2]} size={[.018,1.2,.018]} color="#a2b3c8"/>)}{[-8.8,8.8].map(x=><group key={x}><Box at={[x,3.8,-8.5]} size={[1.6,.2,12]} color="#a9a99b"/><Box at={[x,4.7,-8.5]} size={[.035,.035,12]} color="#48554c"/>{[-13,-10,-7,-4].map(z=><Box key={z} at={[x,4.25,z]} size={[.035,.9,.035]} color="#48554c"/>)}</group>)}{[-6,0,6].map(x=><group key={x}><Box at={[x,5.5,-6]} size={[.06,.08,12]} color="#39443f"/>{[-10,-5,0].map(z=><Lamp key={z} at={[x,5.35,z]} lit={z===-5}/>)}</group>)}
{/* Column-mounted information plaques leave the seating and circulation clear. */}
{p.room==='atrium'&&arrived&&<>
  <Sign at={[3.4,2.05,-1.59]} onClick={p.onDirectory} kind="plaque"><small>Visitor services</small><strong>Find your way ↗</strong><span>Directory · Direct access · Motion</span></Sign>
  <Sign at={[-3.4,2.05,-1.59]} onClick={p.onAbout} kind="plaque"><small>Behind the collection</small><strong>Daniel Mekhail ↗</strong><span>Software / Systems / Curiosity</span></Sign>
</>}
{p.room==='entrance'&&<Sign at={[0,2.45,3.8]} onClick={()=>p.onNavigate('atrium')} kind="welcome"><small>Daniel Mekhail · Digital museum</small><strong>The Archive<span className="welcome-period">.</span></strong><p>Step inside. Follow your curiosity.</p><em>Enter the collection ↗</em><span className="instructions">Drag to look around · Scroll to move closer</span></Sign>}{p.room==='atrium'&&arrived&&<Sign at={[-1,.8,4]} onClick={()=>p.onNavigate('entrance')} kind="return"><span>← Entrance</span></Sign>}
{p.room==='workbench'&&arrived&&<Sign at={[0,.86,.28]} onClick={()=>p.onNavigate('atrium')} kind="return"><span>← Return to atrium</span></Sign>}
{/* Warm metal inlays lead from the atrium into each gallery. */}
{[-1,1].map(side=><group key={side}><Box at={[side*4,.025,-3.5]} size={[3,.012,.025]} color="#a49b76"/><Box at={[side*5.5,.025,-5.5]} size={[.025,.012,4]} color="#a49b76"/></group>)}
<SceneFinish/></>}
export default function Museum(p:Props) {
  const explore=useRef<Exploration>({yaw:0,pitch:0,dolly:0,dragging:false});
  const drag=useRef<{x:number;y:number;id:number}|null>(null);
  const [dragging,setDragging]=useState(false);
  useEffect(()=>{explore.current={yaw:0,pitch:0,dolly:0,dragging:false};drag.current=null;setDragging(false)},[p.room]);
  useEffect(()=>()=>{document.body.style.cursor='auto'},[]);
  const endDrag=()=>{drag.current=null;explore.current.dragging=false;setDragging(false)};
  return <div className={`museum-canvas ${dragging?'dragging':''} ${p.reduced?'reduced-motion':''}`}
    onPointerDown={e=>{
      if((e.target as HTMLElement).tagName!=='CANVAS'||!e.isPrimary||e.button!==0)return;
      drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};
      explore.current.dragging=true;e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);
    }}
    onPointerMove={e=>{
      if(!drag.current||e.pointerId!==drag.current.id)return;
      const rect=e.currentTarget.getBoundingClientRect();
      const delta=dragOffset(e.clientX-drag.current.x,e.clientY-drag.current.y,rect.width,rect.height);
      explore.current.yaw=clamp(explore.current.yaw+delta.yaw,-.65,.65);
      explore.current.pitch=clamp(explore.current.pitch+delta.pitch,-1.2,1.2);
      drag.current.x=e.clientX;drag.current.y=e.clientY;
    }}
    onPointerUp={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);endDrag()}}
    onPointerCancel={endDrag} onLostPointerCapture={endDrag}
    onWheel={e=>{explore.current.dolly=clamp(explore.current.dolly+wheelDistance(e.deltaY,e.deltaMode,e.currentTarget.clientHeight),-2.2,2.5)}}>
    <Canvas shadows={{type:THREE.PCFSoftShadowMap}} dpr={[1,1.5]} camera={{position:[1.8,2.15,9.4],fov:58}}
      gl={{antialias:true,toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:.95}}
      onCreated={({gl})=>{gl.domElement.addEventListener('webglcontextlost',p.onFail,{once:true})}}>
      <Scene {...p} explore={explore}/>
    </Canvas>
  </div>;
}
