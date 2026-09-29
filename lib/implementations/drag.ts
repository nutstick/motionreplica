export const swipeCss = `.swipe-demo { width:300px;max-width:100%;font:13px/1.5 system-ui; }
.swipe-lane { position:relative;overflow:hidden;width:100%;border-radius:10px;background:#b42318; }
.swipe-action { position:absolute;right:0;top:0;bottom:0;width:88px;border:0;background:#b42318;color:white;font:500 12px system-ui; }
.swipe-row { position:relative;display:flex;align-items:center;gap:16px;min-height:72px;padding:12px 10px 12px 18px;background:var(--stage-bg,var(--bg,#f8f9fb));color:var(--stage-ink,var(--ink,#252b34));border:1px solid var(--stage-grid,var(--line,#cbd0d7));border-radius:10px;touch-action:pan-y;box-sizing:border-box; }
.swipe-row button { display:grid;place-items:center;min-height:44px;min-width:44px;padding:0;border:0;border-radius:6px;background:transparent;color:inherit;font-size:18px;letter-spacing:2px; }
.swipe-row button:hover { background:color-mix(in srgb,currentColor 8%,transparent); }
.swipe-restore { width:100%;min-height:72px;border:1px dashed var(--stage-grid,#cbd0d7);border-radius:10px;background:transparent;color:var(--stage-ink,#252b34); }
.swipe-status { margin:10px 0 0;min-height:36px;text-align:center;font:11px/18px system-ui;color:var(--stage-muted,var(--muted,#68778c)); }
.motion-row-copy { display:grid;gap:3px;flex:1;min-width:0; } .motion-row-copy strong { font-size:13px;font-weight:550; } .motion-row-copy small { font-size:11px;color:var(--stage-muted,var(--muted,#68778c)); }
@media(prefers-reduced-motion:reduce) { .swipe-row { transition:none!important; } }`;

export const pickupCss = `.pickup-lane { width:300px;max-width:100%;font:13px/1.5 system-ui;color:var(--stage-ink,var(--ink,#252b34)); }
.pickup-context { display:flex;align-items:center;gap:12px;padding:12px 18px;margin:8px 0;border:1px solid var(--stage-grid,var(--line,#cbd0d7));border-radius:10px;color:var(--stage-muted,var(--muted,#68778c));background:var(--stage-bg,var(--bg,#f8f9fb)); }
.pickup-context > span:first-child { font-size:20px; }
.pickup-row { z-index:1;position:relative;display:flex;align-items:center;gap:10px;padding:10px 14px 10px 6px;background:var(--stage-bg,var(--bg,#f8f9fb));border:1px solid var(--stage-grid,var(--line,#cbd0d7));border-radius:10px;transition:box-shadow 180ms ease-out,scale 180ms ease-out; }
.pickup-row[data-lifted='true'] { scale:1.02;box-shadow:0 4px 8px #0002; }
.pickup-handle { display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--stage-muted,var(--muted,#68778c));touch-action:none;cursor:grab;font-size:22px; }
.pickup-handle:hover { background:color-mix(in srgb,currentColor 8%,transparent); }
.pickup-handle[aria-pressed='true'] { cursor:grabbing; }
#pickup-help { margin:14px 4px 0;font-size:11px;line-height:1.6;color:var(--stage-muted,var(--muted,#68778c)); }
.pickup-status { min-height:18px;margin:6px 4px 0;font-size:11px;color:var(--stage-muted,var(--muted,#68778c)); }
.motion-row-copy { display:grid;gap:3px;flex:1;min-width:0; } .motion-row-copy strong { font-size:13px;font-weight:550; } .motion-row-copy small { font-size:11px;color:var(--stage-muted,var(--muted,#68778c)); }
@media(prefers-reduced-motion:reduce) { .pickup-row { transition:none;scale:1; } }`;

import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';
type Code = Record<CodeTarget, string>;

export function pickupCode(): Code {
  const css = pickupCss;
  const react = `'use client';
import {useRef,useState} from 'react';
import {motion,useMotionValue,useReducedMotion} from 'motion/react';
export function DragPickup(){
 const [lifted,setLifted]=useState(false);const x=useMotionValue(0);const y=useMotionValue(0);const origin=useRef<{x:number;y:number;id:number}|null>(null);const reduced=useReducedMotion();
 function release(){origin.current=null;setLifted(false);x.set(0);y.set(0);}
 return <div className="pickup-lane"><style>{${JSON.stringify(pickupCss)}}</style><div className="pickup-context"><span aria-hidden="true">⠿</span><span className="motion-row-copy"><strong>Project brief</strong><small>Outline the direction</small></span></div><motion.div className="pickup-row" style={{x,y}} animate={{scale:lifted&&!reduced?1.02:1,boxShadow:lifted?'0 4px 8px #0002':'0 0 0 #20252d00'}} transition={{duration:reduced?0:.18}}>
  <button className="pickup-handle" type="button" aria-label="Pick up sample row" aria-pressed={lifted} aria-describedby="pickup-help" style={{minWidth:44,minHeight:44,touchAction:'none',cursor:lifted?'grabbing':'grab'}} onPointerDown={event=>{if(event.button!==0)return;event.currentTarget.setPointerCapture(event.pointerId);origin.current={x:event.clientX,y:event.clientY,id:event.pointerId};setLifted(true);}} onPointerMove={event=>{const start=origin.current;if(!start||start.id!==event.pointerId)return;x.set(Math.max(-40,Math.min(40,event.clientX-start.x)));y.set(Math.max(-24,Math.min(24,event.clientY-start.y)));}} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} onBlur={release} onKeyDown={event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();if(!event.repeat){if(lifted)release();else setLifted(true);}}else if(event.key==='Escape')release();else if(lifted&&event.key.startsWith('Arrow')){event.preventDefault();x.set(Math.max(-40,Math.min(40,x.get()+(event.key==='ArrowRight'?8:event.key==='ArrowLeft'?-8:0))));y.set(Math.max(-24,Math.min(24,y.get()+(event.key==='ArrowDown'?8:event.key==='ArrowUp'?-8:0))));}}}>⠿</button><span className="motion-row-copy"><strong>Design review</strong><small>Ready to move</small></span>
 </motion.div><div className="pickup-context"><span aria-hidden="true">⠿</span><span className="motion-row-copy"><strong>Final handoff</strong><small>Share with the team</small></span></div><p id="pickup-help">Drag the handle to lift. Or press Space, use the arrows, then Escape to release.</p><p className="pickup-status" role="status">{lifted?'Row picked up.':'Row at rest.'}</p></div>;
}`;
  return {
    'html-css': htmlExample(
      '<div class="pickup-lane"><div class="pickup-context"><span aria-hidden="true">⠿</span><span class="motion-row-copy"><strong>Project brief</strong><small>Outline the direction</small></span></div><div class="pickup-row" data-lifted="false"><button class="pickup-handle" type="button" aria-label="Pick up sample row" aria-pressed="false" aria-describedby="pickup-help">⠿</button><span class="motion-row-copy"><strong>Design review</strong><small>Ready to move</small></span></div><div class="pickup-context"><span aria-hidden="true">⠿</span><span class="motion-row-copy"><strong>Final handoff</strong><small>Share with the team</small></span></div><p id="pickup-help">Drag the handle to lift. Or press Space, use the arrows, then Escape to release.</p><p class="pickup-status" role="status">Row at rest.</p></div>',
      css,
      `const row=document.querySelector('.pickup-row');const handle=document.querySelector('.pickup-handle');let start;let lifted=false;let x=0;let y=0;
function update(){row.dataset.lifted=String(lifted);handle.setAttribute('aria-pressed',String(lifted));row.style.transform='translate('+x+'px,'+y+'px)';document.querySelector('.pickup-status').textContent=lifted?'Row picked up.':'Row at rest.';}
function release(){start=null;lifted=false;x=y=0;update();}
handle.addEventListener('pointerdown',event=>{if(event.button!==0)return;handle.setPointerCapture(event.pointerId);start={x:event.clientX,y:event.clientY};lifted=true;update();});handle.addEventListener('pointermove',event=>{if(!start)return;x=Math.max(-40,Math.min(40,event.clientX-start.x));y=Math.max(-24,Math.min(24,event.clientY-start.y));row.style.transform='translate('+x+'px,'+y+'px)';});['pointerup','pointercancel','lostpointercapture','blur'].forEach(type=>handle.addEventListener(type,release));
handle.addEventListener('keydown',event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();if(!event.repeat){if(lifted)release();else{lifted=true;update();}}}else if(event.key==='Escape')release();else if(lifted&&event.key.startsWith('Arrow')){event.preventDefault();x=Math.max(-40,Math.min(40,x+(event.key==='ArrowRight'?8:event.key==='ArrowLeft'?-8:0)));y=Math.max(-24,Math.min(24,y+(event.key==='ArrowDown'?8:event.key==='ArrowUp'?-8:0)));update();}});`,
    ),
    scss: css,
    shadcn: react,
    'react-motion': react,
    'react-native': `import {useMemo,useState} from 'react';
import {PanResponder,Pressable,Text,View} from 'react-native';
import Animated,{useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';
export function DragPickup(){
 const [lifted,setLifted]=useState(false);const x=useSharedValue(0);const y=useSharedValue(0);const lift=useSharedValue(0);const reduced=useReducedMotion();
 function release(){setLifted(false);x.value=0;y.value=0;lift.value=withTiming(0,{duration:reduced?0:180});}
 const responder=useMemo(()=>PanResponder.create({onStartShouldSetPanResponder:()=>true,onPanResponderGrant:()=>{setLifted(true);lift.value=withTiming(1,{duration:reduced?0:180});},onPanResponderMove:(_,gesture)=>{x.value=Math.max(-40,Math.min(40,gesture.dx));y.value=Math.max(-24,Math.min(24,gesture.dy));},onPanResponderRelease:release,onPanResponderTerminate:release}),[reduced]);
 const style=useAnimatedStyle(()=>({transform:[{translateX:x.value},{translateY:y.value},{scale:1+(reduced?0:.02*lift.value)}],shadowOpacity:.16*lift.value,elevation:lift.value*6}));
 return <View style={{padding:24,backgroundColor:'#edf1f6'}}><Animated.View style={[{flexDirection:'row',alignItems:'center',gap:16,padding:12,backgroundColor:'white',borderRadius:6,shadowColor:'#20252d',shadowRadius:10,shadowOffset:{width:0,height:8}},style]}><View {...responder.panHandlers} accessible={false} style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}><Text>⠿</Text></View><Text>Sample row</Text></Animated.View><Pressable accessibilityRole="button" onPress={()=>{if(lifted)release();else{setLifted(true);lift.value=withTiming(1,{duration:reduced?0:180});}}} style={{minHeight:44,padding:12}}><Text>{lifted?'Release row':'Preview pickup'}</Text></Pressable><Text accessibilityLiveRegion="polite">{lifted?'Row picked up.':'Row at rest.'}</Text></View>;
}`,
  };
}

export function swipeCode(): Code {
  const css = swipeCss;
  const react = `'use client';
import {useId,useRef,useState} from 'react';
import {animate,motion,useMotionValue,useReducedMotion} from 'motion/react';
export function SwipeReveal(){
 const [open,setOpen]=useState(false);const [removed,setRemoved]=useState(false);const id=useId();const x=useMotionValue(0);const reduced=useReducedMotion();const origin=useRef<{x:number;y:number;offset:number;dragged:boolean}|null>(null);const animation=useRef<{stop:()=>void}|null>(null);
 function snap(next:boolean){setOpen(next);animation.current?.stop();animation.current=animate(x,next?-88:0,{duration:reduced?0:.24,ease:[.22,1,.36,1]});}
 function end(cancel=false){const start=origin.current;origin.current=null;if(start?.dragged)snap(cancel?open:x.get()<-44);}
 return <div className="swipe-demo"><style>{${JSON.stringify(swipeCss)}}</style>{removed?<button className="swipe-restore" type="button" onClick={()=>{setRemoved(false);setOpen(false);x.set(0);}}>Restore sample row</button>:<div className="swipe-lane">
  <button id={id} type="button" tabIndex={open?0:-1} aria-hidden={!open} onClick={()=>{animation.current?.stop();setRemoved(true);}} style={{position:'absolute',right:0,top:0,bottom:0,width:88,border:0,background:'#b42318',color:'white'}}>Remove</button>
  <motion.div className="swipe-row" style={{x}}
   onPointerDown={event=>{if(event.button!==0||(event.target as HTMLElement).closest('button'))return;animation.current?.stop();event.currentTarget.setPointerCapture(event.pointerId);origin.current={x:event.clientX,y:event.clientY,offset:x.get(),dragged:false};}}
   onPointerMove={event=>{const start=origin.current;if(!start)return;const dx=event.clientX-start.x;if(!start.dragged&&Math.abs(event.clientY-start.y)>Math.abs(dx)){end(true);return;}if(Math.abs(dx)>4)start.dragged=true;if(start.dragged)x.set(Math.max(-88,Math.min(0,start.offset+dx)));}}
   onPointerUp={()=>end()} onPointerCancel={()=>end(true)} onLostPointerCapture={()=>end(true)}>
   <span className="motion-row-copy"><strong>Project notes</strong><small>Updated just now</small></span><button type="button" aria-label={open?'Hide actions':'Show actions'} aria-expanded={open} aria-controls={id} onClick={()=>snap(!open)} style={{minWidth:44,minHeight:44}}>···</button>
  </motion.div>
 </div>}<p className="swipe-status" role="status">{removed?'Sample row removed.':open?'Remove action revealed.':''}</p></div>;
}`;
  return {
    'html-css': htmlExample(
      '<div class="swipe-demo"><div class="swipe-lane"><button class="swipe-action" id="remove-action" type="button" tabindex="-1" aria-hidden="true">Remove</button><div class="swipe-row"><span class="motion-row-copy"><strong>Project notes</strong><small>Updated just now</small></span><button type="button" aria-label="Show actions" aria-expanded="false" aria-controls="remove-action">···</button></div></div><button class="swipe-restore" type="button" hidden>Restore sample row</button><p class="swipe-status" role="status"></p></div>',
      css,
      `const lane=document.querySelector('.swipe-lane');const row=document.querySelector('.swipe-row');const toggle=row.querySelector('button');const action=document.querySelector('.swipe-action');const restore=document.querySelector('.swipe-restore');const status=document.querySelector('.swipe-status');let open=false;let start;let x=0;
function snap(next){open=next;x=next?-88:0;row.style.transition='transform 240ms cubic-bezier(.22,1,.36,1)';row.style.transform='translateX('+x+'px)';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Hide actions':'Show actions');action.tabIndex=open?0:-1;action.setAttribute('aria-hidden',String(!open));status.textContent=open?'Remove action revealed.':'';}
function end(cancel=false){if(!start)return;const dragged=start.dragged;start=null;if(dragged)snap(cancel?open:x<-44);}
row.addEventListener('pointerdown',event=>{if(event.button!==0||event.target.closest('button'))return;row.setPointerCapture(event.pointerId);row.style.transition='none';start={x:event.clientX,y:event.clientY,offset:x,dragged:false};});row.addEventListener('pointermove',event=>{if(!start)return;const dx=event.clientX-start.x;if(!start.dragged&&Math.abs(event.clientY-start.y)>Math.abs(dx)){end(true);return;}if(Math.abs(dx)>4)start.dragged=true;if(start.dragged){x=Math.max(-88,Math.min(0,start.offset+dx));row.style.transform='translateX('+x+'px)';}});row.addEventListener('pointerup',()=>end());row.addEventListener('pointercancel',()=>end(true));row.addEventListener('lostpointercapture',()=>end(true));toggle.addEventListener('click',()=>snap(!open));action.addEventListener('click',()=>{lane.hidden=true;restore.hidden=false;restore.focus();status.textContent='Sample row removed.';});restore.addEventListener('click',()=>{lane.hidden=false;restore.hidden=true;snap(false);toggle.focus();});`,
    ),
    scss: css,
    shadcn: react,
    'react-motion': react,
    'react-native': `import {useMemo,useRef,useState} from 'react';
import {PanResponder,Pressable,Text,View} from 'react-native';
import Animated,{cancelAnimation,Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';
export function SwipeReveal(){
 const [open,setOpen]=useState(false);const [removed,setRemoved]=useState(false);const x=useSharedValue(0);const offset=useRef(0);const isOpen=useRef(false);const reduced=useReducedMotion();
 function snap(next:boolean){isOpen.current=next;setOpen(next);x.value=withTiming(next?-88:0,{duration:reduced?0:240,easing:Easing.bezier(.22,1,.36,1)});}
 const responder=useMemo(()=>PanResponder.create({onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dx)>6&&Math.abs(g.dx)>Math.abs(g.dy),onPanResponderGrant:()=>{cancelAnimation(x);offset.current=x.value;},onPanResponderMove:(_,g)=>{x.value=Math.max(-88,Math.min(0,offset.current+g.dx));},onPanResponderRelease:()=>snap(x.value<-44),onPanResponderTerminate:()=>snap(isOpen.current)}),[reduced]);
 const style=useAnimatedStyle(()=>({transform:[{translateX:x.value}]}));
 return <View style={{maxWidth:320}}>{removed?<Pressable accessibilityRole="button" onPress={()=>{setRemoved(false);snap(false);}} style={{minHeight:44,padding:12}}><Text>Restore sample row</Text></Pressable>:<View style={{position:'relative',overflow:'hidden',borderRadius:6,backgroundColor:'#b42318'}}><Pressable accessibilityRole="button" accessibilityElementsHidden={!open} importantForAccessibility={open?'auto':'no-hide-descendants'} disabled={!open} onPress={()=>setRemoved(true)} style={{position:'absolute',right:0,top:0,bottom:0,width:88,alignItems:'center',justifyContent:'center'}}><Text style={{color:'white'}}>Remove</Text></Pressable><Animated.View {...responder.panHandlers} style={[{flexDirection:'row',alignItems:'center',justifyContent:'space-between',minHeight:64,padding:12,backgroundColor:'#edf1f6'},style]}><Text>Sample row</Text><Pressable accessibilityRole="button" accessibilityState={{expanded:open}} onPress={()=>snap(!isOpen.current)} style={{minHeight:44,padding:12}}><Text>{open?'Hide':'Actions'}</Text></Pressable></Animated.View></View>}<Text accessibilityLiveRegion="polite">{removed?'Sample row removed.':open?'Remove action revealed.':''}</Text></View>;
}`,
  };
}
