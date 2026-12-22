import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

function Shop(){
  const productColors=['#d99b59','#7caa8c','#c77961','#d9c46f'];
  return <group>
    <mesh position={[0,0.65,0]} castShadow receiveShadow><boxGeometry args={[3.5,1.3,1.7]}/><meshStandardMaterial color="#f4ead5"/></mesh>
    <mesh position={[0,1.45,0]} castShadow><boxGeometry args={[3.8,.22,1.95]}/><meshStandardMaterial color="#b98455"/></mesh>
    <mesh position={[0,1.9,0]} castShadow><coneGeometry args={[2.05,.8,4]}/><meshStandardMaterial color="#b87558"/></mesh>
    <mesh position={[-.8,.62,.87]}><boxGeometry args={[.9,.75,.035]}/><meshStandardMaterial color="#8db8ad" metalness={.15} roughness={.25}/></mesh>
    <mesh position={[.75,.48,.88]} castShadow><boxGeometry args={[.52,.95,.08]}/><meshStandardMaterial color="#876746"/></mesh>
    <mesh position={[.75,.48,.94]}><sphereGeometry args={[.035,12,12]}/><meshStandardMaterial color="#e8c879" metalness={.7}/></mesh>
    <mesh position={[0,1.18,.92]}><boxGeometry args={[1.1,.2,.08]}/><meshStandardMaterial color="#d47f5c"/></mesh>
    {Array.from({length:5}).map((_,i)=><mesh key={i} position={[-.9+i*.45,1.18,.97]}><boxGeometry args={[.22,.2,.09]}/><meshStandardMaterial color={i%2?'#f4e4cb':'#d47f5c'}/></mesh>)}
    <mesh position={[0,-.08,0]} receiveShadow><boxGeometry args={[5.8,.15,4.2]}/><meshStandardMaterial color="#d8e5d7"/></mesh>
    <mesh position={[-1.4,.15,-.7]}><boxGeometry args={[.75,.35,.55]}/><meshStandardMaterial color="#987653"/></mesh>
    {productColors.map((c,i)=><mesh key={i} position={[-1.62+(i%2)*.4,.43+Math.floor(i/2)*.03,-.7]} castShadow><boxGeometry args={[.18,.22,.2]}/><meshStandardMaterial color={c}/></mesh>)}
    <mesh position={[1.75,.15,-.7]}><cylinderGeometry args={[.2,.25,.35,16]}/><meshStandardMaterial color="#b98b5e"/></mesh>
    <mesh position={[1.75,.42,-.7]}><boxGeometry args={[.42,.12,.34]}/><meshStandardMaterial color="#557d70"/></mesh>
  </group>
}
function Coin({position}:{position:[number,number,number]}){
 return <Float speed={1.5} rotationIntensity={.5} floatIntensity={.35}><mesh position={position} rotation={[Math.PI/2,0,0]} castShadow><cylinderGeometry args={[.23,.23,.07,32]}/><meshStandardMaterial color="#e4bd63" metalness={.72} roughness={.25}/></mesh></Float>
}
export default function AccountingScene(){
 const dots=useMemo(()=>Array.from({length:35},(_,i)=>({x:(i%7-3)*.65,z:(Math.floor(i/7)-2)*.55})),[]);
 return <div className="three-canvas">
  <Canvas shadows camera={{position:[5,4.2,6],fov:42}} dpr={[1,1.6]}>
   <color attach="background" args={['#e8f0e9']}/>
   <ambientLight intensity={1.25}/>
   <directionalLight position={[5,8,5]} intensity={2.2} castShadow shadow-mapSize={[1024,1024]}/>
   <pointLight position={[-4,3,-2]} intensity={.6} color="#c4e3ce"/>
   <Shop/>
   <Coin position={[-2.25,1.1,.3]}/><Coin position={[2.2,1.25,-.2]}/>
   {dots.map((d,i)=><mesh key={i} position={[d.x,-.005,d.z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.012,8]}/><meshBasicMaterial color="#91ae96"/></mesh>)}
   <ContactShadows position={[0,-.005,0]} opacity={.28} scale={9} blur={2.5}/>
   <OrbitControls enablePan={false} minDistance={5} maxDistance={10} maxPolarAngle={Math.PI/2.05}/>
  </Canvas>
 </div>
}
