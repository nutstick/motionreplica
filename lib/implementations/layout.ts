import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';
type Code = Record<CodeTarget, string>;

export function sheetCode(): Code {
  const css = `.map-demo { --map-bg:var(--stage-bg,#f8f9fb);--map-ink:var(--stage-ink,#252b34);--map-muted:var(--stage-muted,#667080);--map-line:var(--stage-grid,#dce1e8);--map-accent:var(--stage-link,#175bc5);position:relative;width:360px;max-width:100%;height:240px;overflow:hidden;border:1px solid var(--map-line);border-radius:12px;background:var(--map-bg);color:var(--map-ink);font:14px/1.5 system-ui,sans-serif;isolation:isolate; }
.map-art { position:absolute;inset:0;width:100%;height:100%; }
.map-streets { fill:none;stroke:var(--map-line);stroke-width:10; }
.map-water { fill:none;stroke:color-mix(in srgb,var(--map-accent) 14%,var(--map-bg));stroke-width:38; }
.map-route { fill:none;stroke:var(--map-accent);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round; }
.map-caption { position:absolute;left:16px;bottom:14px;margin:0;font-size:11px;color:var(--map-muted); }
.map-trigger { position:absolute;top:42px;left:154px;display:flex;align-items:center;gap:7px;min-height:44px;padding:0 12px;border:1px solid var(--map-line);border-radius:24px;background:var(--map-bg);color:var(--map-ink);box-shadow:0 3px 10px #0000000d;font:500 12px system-ui;cursor:pointer; }
.map-trigger svg { width:15px;height:15px;color:var(--map-accent);fill:none;stroke:currentColor;stroke-width:1.7; }
.map-trigger:hover { border-color:var(--map-accent); }
.map-demo button:focus-visible { outline:2px solid var(--map-accent);outline-offset:3px; }
.detail-sheet { position:absolute;bottom:0;left:0;right:0;padding:12px 18px 18px;border-top:1px solid var(--map-line);border-radius:16px 16px 0 0;background:color-mix(in srgb,var(--map-bg),var(--map-ink) 3%);box-shadow:0 -6px 24px #0000000a; }
.detail-sheet[hidden] { display:none; }
.sheet-grip { width:28px;height:3px;margin:0 auto 12px;border-radius:4px;background:var(--map-line); }
.sheet-heading { display:flex;align-items:center;justify-content:space-between;gap:12px; }
.detail-sheet h2 { margin:0;font-size:19px;font-weight:600;letter-spacing:-.025em;line-height:1.3; }
.sheet-close { display:grid;place-items:center;flex:none;width:44px;height:44px;margin:-8px -8px -8px 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--map-muted);cursor:pointer; }
.sheet-close:hover { background:color-mix(in srgb,var(--map-ink) 7%,transparent);color:var(--map-ink); }
.sheet-close svg { width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round; }
.detail-sheet p { margin:5px 0 12px;font-size:12px;color:var(--map-muted); }
.sheet-meta { display:flex;gap:16px;font-size:11px;color:var(--map-muted); }
.sheet-meta strong { color:var(--map-ink);font-weight:500; }
.map-sr-only { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0; }
@media(prefers-color-scheme:dark) { .map-demo { --map-bg:var(--stage-bg,#101317);--map-ink:var(--stage-ink,#eef0f3);--map-muted:var(--stage-muted,#a8b1be);--map-line:var(--stage-grid,#353d49);--map-accent:var(--stage-link,#94bfff); } }
@media(prefers-reduced-motion:reduce) { .detail-sheet { animation:none;transition:none; } }`;
  const map = `<svg class="map-art" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="map-streets" d="M-20 48 380 142M-20 164 380 258M46-20 4 260M163-20 109 260M307-20 254 260"/><path class="map-water" d="M-20 202C70 206 98 70 199 97S295 70 380 8"/><path class="map-route" d="M-20 177C65 184 96 45 203 73S296 46 374-8"/></svg>`;
  const pin = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8c0 4-6 9-6 9S4 12 4 8a6 6 0 1 1 12 0Z"/><circle cx="10" cy="8" r="2"/></svg>';
  const closeIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg><span class="map-sr-only">Close details</span>';
  const markup = `<div class="map-demo">${map}<p class="map-caption">Canalside · Walking route</p><button class="map-trigger" type="button" aria-expanded="false" aria-controls="place-details">${pin}Canal walk</button><section class="detail-sheet" id="place-details" aria-label="Place details" aria-hidden="true" inert hidden><div class="sheet-grip" aria-hidden="true"></div><div class="sheet-heading"><h2>Along the canal</h2><button class="sheet-close" type="button" aria-label="Close details">${closeIcon}</button></div><p>A quiet walk beside the water.</p><div class="sheet-meta"><span><strong>1.8 km</strong> loop</span><span><strong>24 min</strong> walk</span></div></section></div>`;
  const script = `const root=document.querySelector('.map-demo');const trigger=root.querySelector('.map-trigger');const sheet=root.querySelector('.detail-sheet');const closeButton=sheet.querySelector('.sheet-close');const reduced=matchMedia('(prefers-reduced-motion:reduce)');let animation;
function toggle(open){
 const from=sheet.hidden?'translateY(100%)':getComputedStyle(sheet).transform;
 animation?.cancel();animation=null;
 trigger.setAttribute('aria-expanded',String(open));sheet.hidden=false;sheet.inert=!open;sheet.setAttribute('aria-hidden',String(!open));
 if(open)closeButton.focus({preventScroll:true});else trigger.focus({preventScroll:true});
 if(reduced.matches){sheet.hidden=!open;return;}
 const current=sheet.animate([{transform:from},{transform:open?'translateY(0)':'translateY(100%)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
 animation=current;
 current.finished.then(()=>{if(animation!==current)return;sheet.hidden=!open;current.cancel();animation=null;}).catch(()=>{});
}
trigger.addEventListener('click',()=>toggle(trigger.getAttribute('aria-expanded')!=='true'));
closeButton.addEventListener('click',()=>toggle(false));
root.addEventListener('keydown',event=>{if(event.key==='Escape'&&trigger.getAttribute('aria-expanded')==='true'){event.preventDefault();toggle(false);}});
reduced.addEventListener('change',()=>{if(!reduced.matches)return;animation?.cancel();animation=null;sheet.hidden=trigger.getAttribute('aria-expanded')!=='true';});`;
  const jsx = (value: string) => value.replaceAll('class=', 'className=');
  const react = `'use client';

import {useId,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';

export function MapDetailSheet(){
 const [open,setOpen]=useState(false);const id=useId();const trigger=useRef<HTMLButtonElement>(null);const closeButton=useRef<HTMLButtonElement>(null);const reduced=useReducedMotion();
 function toggle(next:boolean){setOpen(next);if(next)requestAnimationFrame(()=>closeButton.current?.focus({preventScroll:true}));else trigger.current?.focus({preventScroll:true});}
 return <div className="map-demo" onKeyDown={event=>{if(event.key==='Escape'&&open){event.preventDefault();toggle(false);}}}>
  <style>{${JSON.stringify(css)}}</style>
  ${jsx(map)}<p className="map-caption">Canalside · Walking route</p>
  <button className="map-trigger" ref={trigger} type="button" aria-expanded={open} aria-controls={id} onClick={()=>toggle(!open)}>${jsx(pin)}Canal walk</button>
  <motion.section className="detail-sheet" id={id} aria-label="Place details" inert={!open} aria-hidden={!open} initial={false} animate={{y:open?0:'100%'}} transition={{duration:reduced?0:.42,ease:[.22,1,.36,1]}}>
   <div className="sheet-grip" aria-hidden="true"/><div className="sheet-heading"><h2>Along the canal</h2><button ref={closeButton} className="sheet-close" type="button" aria-label="Close details" onClick={()=>toggle(false)}>${jsx(closeIcon)}</button></div>
   <p>A quiet walk beside the water.</p><div className="sheet-meta"><span><strong>1.8 km</strong> loop</span><span><strong>24 min</strong> walk</span></div>
  </motion.section>
 </div>;
}`;
  return {
    'html-css': htmlExample(markup, css, script),
    scss: css,
    shadcn: react,
    'react-motion': react,
    'react-native': `import {useState} from 'react';
import {Pressable,Text,View,useColorScheme} from 'react-native';
import Svg,{Path} from 'react-native-svg';
import Animated,{Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';

export function MapDetailSheet(){
 const [open,setOpen]=useState(false);const position=useSharedValue(160);const reduced=useReducedMotion();const dark=useColorScheme()==='dark';
 const ink=dark?'#eef0f3':'#252b34',muted=dark?'#a8b1be':'#667080',bg=dark?'#101317':'#f8f9fb',line=dark?'#353d49':'#dce1e8',accent=dark?'#94bfff':'#175bc5';
 const style=useAnimatedStyle(()=>({transform:[{translateY:position.value}]}));
 function toggle(next:boolean){setOpen(next);position.value=withTiming(next?0:160,{duration:reduced?0:420,easing:Easing.bezier(.22,1,.36,1)});}
 return <View style={{position:'relative',width:'100%',maxWidth:360,height:240,overflow:'hidden',borderRadius:12,borderWidth:1,borderColor:line,backgroundColor:bg}}>
  <Svg width="100%" height="100%" viewBox="0 0 360 240" style={{position:'absolute'}} accessible={false}>
   <Path d="M-20 48 380 142M-20 164 380 258M46-20 4 260M163-20 109 260M307-20 254 260" fill="none" stroke={line} strokeWidth={10}/>
   <Path d="M-20 202C70 206 98 70 199 97S295 70 380 8" fill="none" stroke={accent} strokeOpacity={.14} strokeWidth={38}/>
   <Path d="M-20 177C65 184 96 45 203 73S296 46 374-8" fill="none" stroke={accent} strokeWidth={2} strokeDasharray="3 5"/>
  </Svg>
  <Text style={{position:'absolute',left:16,bottom:14,fontSize:11,color:muted}}>Canalside · Walking route</Text>
  <Pressable accessibilityRole="button" accessibilityState={{expanded:open}} onPress={()=>toggle(!open)} style={{position:'absolute',top:42,right:44,minHeight:44,paddingHorizontal:12,justifyContent:'center',borderRadius:24,borderWidth:1,borderColor:line,backgroundColor:bg}}><Text style={{fontSize:12,fontWeight:'500',color:ink}}>Canal walk</Text></Pressable>
  <Animated.View pointerEvents={open?'auto':'none'} accessibilityElementsHidden={!open} importantForAccessibility={open?'auto':'no-hide-descendants'} style={[{position:'absolute',bottom:0,left:0,right:0,height:160,padding:18,borderTopWidth:1,borderColor:line,borderTopLeftRadius:16,borderTopRightRadius:16,backgroundColor:dark?'#1b2027':'#f0f2f5'},style]}>
   <View style={{width:28,height:3,borderRadius:4,backgroundColor:line,alignSelf:'center',marginBottom:12}}/>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text accessibilityRole="header" style={{fontSize:19,fontWeight:'600',color:ink}}>Along the canal</Text><Pressable accessibilityRole="button" accessibilityLabel="Close details" onPress={()=>toggle(false)} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:24,color:muted}}>×</Text></Pressable></View>
   <Text style={{fontSize:12,color:muted}}>A quiet walk beside the water.</Text><Text style={{marginTop:12,fontSize:11,color:muted}}>1.8 km loop · 24 min walk</Text>
  </Animated.View>
 </View>;
}`,
  };
}
