import * as THREE from 'three';
const clamp=(v:number)=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
/** Coastal daylight: direct light responds to cloud cover, ambient remains readable. */
export function coastalLighting(daylight:number,elevation:number,weather:number,storm:number){
  const day=clamp(daylight),cloud=clamp(Math.max(weather,storm)),heavy=clamp(storm);
  const lowSun=(1-THREE.MathUtils.smoothstep(elevation,.05,.55))*THREE.MathUtils.smoothstep(elevation,-.12,.10)*(1-cloud*.85);
  return {
    sunIntensity:(.24+day*2.85)*(1-cloud*.42-heavy*.22),
    fillIntensity:(.95+day*.55)*(1-cloud*.10),
    sunColor:[.52+day*.48,.62+day*.32-lowSun*.13,.88+day*.12-lowSun*.30] as const,
    fillColor:[.60+day*.15,.67+day*.14,.86+day*.08] as const,
    groundColor:[.34+day*.09,.36+day*.10,.33+day*.09] as const,
    fogDensity:.00115+(1-day)*.00155+cloud*.00024+heavy*.00072
  };
}
/** Quantize in the light camera's XY plane, rather than snapping world X/Z by meters.
 * Inputs and scratch vectors are caller-owned; no allocations in the update loop.
 */
export function snapShadowTarget(target:THREE.Vector3,direction:THREE.Vector3,width:number,height:number,mapWidth:number,mapHeight:number,right:THREE.Vector3,up:THREE.Vector3):void{
  if(width<=0||height<=0||mapWidth<=0||mapHeight<=0||direction.lengthSq()<.5)return;
  right.set(direction.z,0,-direction.x);
  if(right.lengthSq()<1e-8)right.set(1,0,0);else right.normalize();
  up.crossVectors(direction,right).normalize();
  const dx=width/mapWidth,dy=height/mapHeight,x=target.dot(right),y=target.dot(up);
  target.addScaledVector(right,Math.round(x/dx)*dx-x).addScaledVector(up,Math.round(y/dy)*dy-y);
}
