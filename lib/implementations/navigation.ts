import type { BlueprintSeed, CodeTarget } from '../blueprints';
import { htmlExample } from './source';

type Code = Record<CodeTarget, string>;
export function tabsCode(seed: BlueprintSeed): Code {
  const duration = Number.parseFloat(seed.timing);
  const segmented = seed.preview === 'segment';
  const css = `.demo-tabs { max-width:420px; font:14px/1.5 system-ui; color:#20252d; }
.demo-tablist { position:relative; display:flex; padding:4px; border-radius:8px; background:#e7edf5; }
.demo-tablist button { position:relative; z-index:1; flex:1; min-width:0; min-height:44px; padding:8px; border:0; border-radius:5px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
.demo-tablist button[aria-selected='true'] { color:white; }
.demo-tablist button:focus-visible { outline:2px solid #175bc5;outline-offset:4px; }
.demo-tab-indicator { position:absolute; top:4px; bottom:4px; left:4px; width:calc((100% - 8px)/3); border-radius:5px; background:#175bc5; transform:translateX(calc(var(--selected,0)*100%)); transition:transform ${duration}ms cubic-bezier(.22,1,.36,1); }
.demo-tabs [role='tabpanel'] { box-sizing:border-box; margin-top:12px; min-height:104px; padding:18px 20px; border:1px solid var(--stage-grid,#cbd0d7); border-radius:8px; background:var(--stage-bg,#f8f9fb); color:var(--stage-ink,#20252d); }
.demo-tabs [role='tabpanel'] strong { display:block; margin-bottom:6px; font-size:14px; font-weight:600; }
.demo-tabs [role='tabpanel'] p { margin:0; color:var(--stage-muted,#68778c); font-size:13px; line-height:1.5; }
@media(prefers-reduced-motion:reduce) { .demo-tab-indicator { transition:none; } }`;
  const labels = ['Overview', 'Notes', 'Team'];
  const descriptions = ['A snapshot of the project and what comes next.', 'Ideas, decisions, and details worth keeping.', 'The people working together on this project.'];
  const markup = `<div class="demo-tabs"><div class="demo-tablist" role="tablist" aria-label="Project view"><span class="demo-tab-indicator" aria-hidden="true"></span>${labels.map((label, i) => `<button type="button" role="tab" id="project-tab-${i}" aria-controls="project-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('')}</div>${labels.map((label, i) => `<div role="tabpanel" id="project-panel-${i}" aria-labelledby="project-tab-${i}" tabindex="0" ${i === 0 ? '' : 'hidden'}><strong>${label}</strong><p>${descriptions[i]}</p></div>`).join('')}</div>`;
  const script = `const root=document.querySelector('.demo-tabs');
const tabs=[...root.querySelectorAll('[role=tab]')];const panels=[...root.querySelectorAll('[role=tabpanel]')];
function select(index,focus=false){
  ${segmented ? `const indicator=root.querySelector('.demo-tab-indicator');const previous=Number(root.style.getPropertyValue('--selected')||0);indicator.getAnimations().forEach(animation=>animation.cancel());if(!matchMedia('(prefers-reduced-motion:reduce)').matches)indicator.animate([{transform:'translateX('+(previous*100)+'%) scaleX(1)'},{transform:'translateX('+((previous+index)*50)+'%) scaleX(1.25)'},{transform:'translateX('+(index*100)+'%) scaleX(1)'}],{duration:${duration},easing:'cubic-bezier(.22,1,.36,1)'});` : ''}
  root.style.setProperty('--selected',index);
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});
  if(focus)tabs[index].focus();
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>select(index));
  tab.addEventListener('keydown',event=>{
    const next=event.key==='ArrowRight'?(index+1)%tabs.length:event.key==='ArrowLeft'?(index-1+tabs.length)%tabs.length:event.key==='Home'?0:event.key==='End'?tabs.length-1:-1;
    if(next<0)return;event.preventDefault();select(next,true);
  });
});`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import {useId,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
${shadcn ? "import {Button} from '@/components/ui/button';\n" : ''}
const labels=['Overview','Notes','Team'];
const descriptions=${JSON.stringify(descriptions)};
export function MotionTabs(){
  const [selected,setSelected]=useState(0);const id=useId();const reduced=useReducedMotion();const refs=useRef<(HTMLButtonElement|null)[]>([]);
  return <div style={{maxWidth:420}}>
    <div role="tablist" aria-label="Project view" style={{position:'relative',display:'flex',padding:4,background:'#e7edf5',borderRadius:8}}>
      <motion.span aria-hidden="true" initial={false} animate={{x:(selected*100)+'%'${segmented ? ',scaleX:reduced?1:[1,1.25,1]' : ''}}} transition={{duration:reduced?0:${duration / 1000},ease:[.22,1,.36,1]}} style={{position:'absolute',top:4,bottom:4,left:4,width:'calc((100% - 8px)/3)',background:'#175bc5',borderRadius:5}}/>
      {labels.map((label,index)=><${tag}${shadcn ? ' variant="ghost"' : ''} key={label} ref={element=>{refs.current[index]=element;}} type="button" role="tab" id={id+'-tab-'+index} aria-controls={id+'-panel-'+index} aria-selected={selected===index} tabIndex={selected===index?0:-1} onClick={()=>setSelected(index)} onKeyDown={event=>{
        const next=event.key==='ArrowRight'?(index+1)%3:event.key==='ArrowLeft'?(index+2)%3:event.key==='Home'?0:event.key==='End'?2:-1;
        if(next<0)return;event.preventDefault();setSelected(next);refs.current[next]?.focus();
      }} style={{position:'relative',flex:1,minWidth:0,minHeight:44,padding:8,border:0,background:'transparent',color:selected===index?'white':'#20252d'}}>{label}</${tag}>)}
    </div>
    {labels.map((label,index)=><div key={label} role="tabpanel" id={id+'-panel-'+index} aria-labelledby={id+'-tab-'+index} tabIndex={0} hidden={selected!==index} style={{boxSizing:'border-box',marginTop:12,minHeight:104,padding:'18px 20px',border:'1px solid var(--stage-grid,#cbd0d7)',borderRadius:8,background:'var(--stage-bg,#f8f9fb)',color:'var(--stage-ink,#20252d)'}}><strong style={{display:'block',marginBottom:6,fontSize:14,fontWeight:600}}>{label}</strong><p style={{margin:0,fontSize:13,lineHeight:1.5,color:'var(--stage-muted,#68778c)'}}>{descriptions[index]}</p></div>)}
  </div>;
}`;
  };
  return {
    'html-css': htmlExample(markup, css, script),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import {useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import Animated,{Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withSequence,withTiming} from 'react-native-reanimated';

const labels=['Overview','Notes','Team'];
const descriptions=${JSON.stringify(descriptions)};
export function MotionTabs(){
  const [selected,setSelected]=useState(0);const [width,setWidth]=useState(0);const index=useSharedValue(0);const stretch=useSharedValue(1);const reduced=useReducedMotion();
  const indicator=useAnimatedStyle(()=>({transform:[{translateX:index.value*(width-8)/3},{scaleX:stretch.value}]}));
  return <View>
    <View onLayout={event=>setWidth(event.nativeEvent.layout.width)} style={{position:'relative',flexDirection:'row',padding:4,borderRadius:8,backgroundColor:'#e7edf5'}}>
      <Animated.View pointerEvents="none" style={[{position:'absolute',left:4,top:4,bottom:4,width:Math.max(0,(width-8)/3),borderRadius:5,backgroundColor:'#175bc5'},indicator]}/>
      {labels.map((label,i)=><Pressable key={label} accessibilityRole="tab" accessibilityState={{selected:selected===i}} onPress={()=>{setSelected(i);${segmented ? 'stretch.value=reduced?1:withSequence(withTiming(1.25,{duration:180}),withTiming(1,{duration:120}));' : ''}index.value=withTiming(i,{duration:reduced?0:${duration},easing:Easing.bezier(.22,1,.36,1)});}} style={{flex:1,minHeight:44,alignItems:'center',justifyContent:'center'}}><Text style={{color:selected===i?'white':'#20252d'}}>{label}</Text></Pressable>)}
    </View>
    <View accessibilityLiveRegion="polite" style={{marginTop:12,minHeight:104,padding:20,borderWidth:1,borderColor:'#cbd0d7',borderRadius:8,backgroundColor:'#f8f9fb'}}><Text style={{fontSize:14,fontWeight:'600',marginBottom:6,color:'#20252d'}}>{labels[selected]}</Text><Text style={{fontSize:13,lineHeight:20,color:'#68778c'}}>{descriptions[selected]}</Text></View>
  </View>;
}`,
  };
}
