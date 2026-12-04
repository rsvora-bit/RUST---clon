import {Noise} from './noise';

export type MineralSurface='rock'|'soil';
const clamp=(v:number,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const wrap=(v:number,n:number)=>((v%n)+n)%n;
const smooth=(v:number)=>v*v*(3-2*v);
/** Periodic lattice noise: no edge feather, same field on either side of a tile. */
export function periodicMineralNoise(noise:Noise,u:number,v:number,period:number):number{
  const x=u*period,y=v*period,ix=Math.floor(x),iy=Math.floor(y),fx=smooth(x-ix),fy=smooth(y-iy);
  const a=noise.hash(wrap(ix,period),wrap(iy,period)),b=noise.hash(wrap(ix+1,period),wrap(iy,period));
  const c=noise.hash(wrap(ix,period),wrap(iy+1,period)),d=noise.hash(wrap(ix+1,period),wrap(iy+1,period));
  return (a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;
}
export interface MineralMaps {color:Uint8Array;normal:Uint8Array;roughness:Uint8Array}
/** Original deterministic PBR maps. Height, albedo and roughness share the same mineral field. */
export function mineralMaps(kind:MineralSurface,seed:number,size=128):MineralMaps{
  if(!Number.isInteger(size)||size<4||size>1024)throw new RangeError('Invalid mineral texture size');
  const noise=new Noise(seed),height=new Float32Array(size*size),rough=new Float32Array(size*size);
  const color=new Uint8Array(size*size*4),normal=new Uint8Array(size*size*4),roughness=new Uint8Array(size*size*4);
  const stone=kind==='rock',palette=stone?[113,111,103]:[104,85,63];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size,v=y/size,i=y*size+x,p=periodicMineralNoise(noise,u,v,5),q=periodicMineralNoise(noise,u,v,13),grain=periodicMineralNoise(noise,u,v,Math.min(64,size/2|0));
    const warp=(periodicMineralNoise(noise,u,v,7)-.5)*.8;
    const seam=1-Math.abs(Math.sin(Math.PI*(u*5+v*3+warp)));
    const fracture=stone?Math.pow(seam,10):0;
    height[i]=p*.32+q*.22+grain*(stone?.14:.24)-fracture*.12;
    const variation=.76+p*.25+q*.16+grain*.16-fracture*.14;
    const mineral=(q-.5)*8;
    for(let k=0;k<3;k++)color[i*4+k]=Math.round(clamp(palette[k]!*variation+(k===0?mineral:k===2?-mineral*.5:0),0,255));
    color[i*4+3]=255;
    rough[i]=clamp((stone?.76:.84)+q*.12+grain*.065+fracture*.055,.65,.99);
  }
  const sample=(x:number,y:number)=>height[wrap(y,size)*size+wrap(x,size)]!;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=y*size+x,o=i*4,dx=(sample(x+1,y)-sample(x-1,y))*size*.25,dy=(sample(x,y+1)-sample(x,y-1))*size*.25,len=Math.hypot(dx,dy,1);
    normal[o]=Math.round((-.5*dx/len+.5)*255);normal[o+1]=Math.round((-.5*dy/len+.5)*255);normal[o+2]=Math.round((.5/len+.5)*255);normal[o+3]=255;
    const r=Math.round(rough[i]!*255);roughness[o]=roughness[o+1]=roughness[o+2]=r;roughness[o+3]=255;
  }
  return {color,normal,roughness};
}
