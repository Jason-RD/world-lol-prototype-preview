import React from "react"
export type LeverageControlProps={cap:number,mode?:'Isolated'|'Cross',value?:number}
export function LeverageControl({cap,mode='Isolated',value=5}:LeverageControlProps){
 const initial=Math.min(value,cap)
 return <section className="lev48"><label className="row48"><b>Leverage</b><output>{initial}×</output><input aria-label="Leverage" type="range" min="1" step="1" max={cap} defaultValue={initial}/></label>
 <div className="row48"><small>1×</small><small>{cap}× market max</small></div>
 <details><summary>Margin · <span>{mode}</span></summary><label><input type="checkbox" data-cross="" defaultChecked={mode==='Cross'}/> Cross · Advanced</label><p>Cross uses shared collateral. Isolated limits collateral to the posted margin.</p></details></section>
}
