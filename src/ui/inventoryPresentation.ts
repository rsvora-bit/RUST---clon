import type {ItemStack,Language} from '../core/types';
import {FIREARMS,isFirearm,loadedRounds} from '../combat/firearms';
import {itemName} from '../items/localization';
import {keyLabel,t} from './i18n';

/** Keep inventory DOM invalidation separate from the equipped item readout. */
export function hotbarPresentation(inventory:readonly (ItemStack|null)[],activeSlot:number,language:Language,reloadKey='KeyR'){
  const active=inventory[activeSlot];
  const name=active?itemName(active.itemId,language):t(language,'emptyHands');
  let label=name;
  if(active&&isFirearm(active.itemId)){
    const weapon=FIREARMS[active.itemId];
    const reserve=inventory.reduce((count,stack)=>count+(stack?.itemId===weapon.ammoItemId?stack.count:0),0);
    const ammo=language==='cs'?(weapon.ammoItemId==='shotgunShells'?'NÁBOJE':'ZÁSOBA'):(weapon.ammoItemId==='shotgunShells'?'SHELLS':'RESERVE');
    label=`${name} · ${loadedRounds(active,weapon)}/${weapon.magazineSize} · ${reserve} ${ammo} · ${keyLabel(reloadKey)} ${language==='cs'?'PŘEBÍT':'RELOAD'}`;
  }
  return {slotsKey:JSON.stringify([language,inventory.slice(0,6),activeSlot]),label};
}

export function conditionPercent(condition:number,max:number):number{
  return Number.isFinite(condition)&&Number.isFinite(max)&&max>0?Math.max(0,Math.min(100,condition/max*100)):0;
}
