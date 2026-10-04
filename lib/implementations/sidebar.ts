import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

const groups = [
  { title: 'Motion', icon: 'M10 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0M3 7h4M1 12h6M3 17h4', color: '#4964b2', dark: '#a5b8ff', items: ['Easing', 'Duration', 'Stagger'] },
  { title: 'Appearance', icon: 'M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.3 1.3 0 0 1 .9-2.2H18a3 3 0 0 0 3-3.1A9 9 0 0 0 12 3M7.5 10h.01M10 6.5h.01M14.5 6.5h.01M17.5 10h.01', color: '#a43e68', dark: '#f4a1c1', items: ['Theme', 'Accent Color', 'Contrast'] },
];

export function sidebarCode(): Record<CodeTarget, string> {
  const travel = `function moveDot(dot,row){
 const y=row.offsetTop+(row.offsetHeight-4)/2,color=getComputedStyle(row).getPropertyValue('--section-color').trim();
 const sameRow=dot.dataset.y===String(y);
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(dot.dataset.y===String(y)&&dot.dataset.color===color&&!reduced)return;
 const current=new DOMMatrixReadOnly(getComputedStyle(dot).transform),oldColor=getComputedStyle(dot).backgroundColor;
 dot.getAnimations().forEach(animation=>animation.cancel());
 dot.style.transform='translate(0px,'+y+'px)';dot.style.backgroundColor=color;
 dot.dataset.y=String(y);dot.dataset.color=color;
 if(reduced||sameRow||!dot.hasAttribute('data-ready'))return;
 const ease='cubic-bezier(.22,1,.36,1)';
 dot.animate([
  {transform:'translate('+current.m41+'px,'+current.m42+'px)',backgroundColor:oldColor,offset:0,easing:ease},
  {transform:'translate(-6px,'+current.m42+'px)',backgroundColor:oldColor,offset:.18,easing:ease},
  {transform:'translate(-6px,'+y+'px)',backgroundColor:color,offset:.58,easing:'linear'},
  {transform:'translate(-6px,'+y+'px)',backgroundColor:color,offset:.72,easing:ease},
  {transform:'translate(0px,'+y+'px)',backgroundColor:color,offset:1}
 ],{duration:380,easing:'linear'});
}`;
  const css = `.active-sidebar { --sidebar-accent:#4964b2; --sidebar-bg:var(--stage-bg,#fafaf8); --sidebar-ink:var(--stage-ink,#30332f); --sidebar-muted:var(--stage-muted,#686b65); position:relative; width:320px; max-width:100%; background:var(--sidebar-bg); color:var(--sidebar-ink); font:13px/1.4 system-ui,sans-serif; }
.active-sidebar-scroll { max-height:400px; overflow:auto; padding:22px 24px 12px; }
.sidebar-content { position:relative; }
.sidebar-group { --section-color:var(--section-light); }
.sidebar-group + .sidebar-group { margin-top:28px; }
.sidebar-heading { display:flex; align-items:center; gap:8px; margin:0 0 8px; font-size:13px; font-weight:500; }
.sidebar-icon { width:16px; height:16px; flex:none; color:var(--section-color); }
.sidebar-row { display:flex; position:relative; align-items:center; gap:8px; width:100%; min-height:36px; padding:0; border:0; background:transparent; color:var(--sidebar-muted); text-align:left; font:inherit; cursor:pointer; }
.sidebar-row-content { position:relative; display:inline-block; transform:translateX(0); transition:transform 160ms cubic-bezier(.22,1,.36,1); }
.sidebar-label-color { position:absolute; inset:0; color:var(--section-color); white-space:nowrap; clip-path:inset(0 100% 0 0); transition:clip-path 160ms cubic-bezier(.22,1,.36,1) 60ms; pointer-events:none; }
.sidebar-dot { position:absolute; top:0; left:0; width:4px; height:4px; border-radius:50%; background:var(--sidebar-accent); pointer-events:none; }
.sidebar-row[data-active='true'] .sidebar-row-content { transform:translateX(12px); transition:transform 180ms cubic-bezier(.22,1,.36,1) 260ms; }
.sidebar-row[data-active='true'] .sidebar-label-color { clip-path:inset(0 0 0 0); transition-delay:340ms; }
.sidebar-row:focus-visible { outline:2px solid var(--section-color); outline-offset:2px; border-radius:3px; }
:root[data-theme='dark'] .active-sidebar { --sidebar-accent:#a5b8ff; --sidebar-bg:var(--stage-bg,#191c20); --sidebar-ink:var(--stage-ink,#edf0f4); --sidebar-muted:var(--stage-muted,#adb5c0); }
:root[data-theme='dark'] .sidebar-group { --section-color:var(--section-dark); }
@media(prefers-color-scheme:dark) {
 :root:not([data-theme='light']) .active-sidebar { --sidebar-accent:#a5b8ff; --sidebar-bg:var(--stage-bg,#191c20); --sidebar-ink:var(--stage-ink,#edf0f4); --sidebar-muted:var(--stage-muted,#adb5c0); }
 :root:not([data-theme='light']) .sidebar-group { --section-color:var(--section-dark); }
}
@media(pointer:coarse) { .sidebar-row { min-height:44px; } }
@media(prefers-reduced-motion:reduce) { .sidebar-row-content,.sidebar-row[data-active='true'] .sidebar-row-content,.sidebar-label-color,.sidebar-row[data-active='true'] .sidebar-label-color { transition:none; } }`;
  const markup = `<nav class="active-sidebar" aria-label="Motion playground"><div class="active-sidebar-scroll"><div class="sidebar-content"><span class="sidebar-dot" aria-hidden="true"></span>${groups.map((g, gi) => `<section class="sidebar-group" style="--section-light:${g.color};--section-dark:${g.dark}"><h2 class="sidebar-heading"><svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${g.icon}"/></svg>${g.title}</h2>${g.items.map((label, i) => `<button type="button" class="sidebar-row" data-active="${gi === 0 && i === 0}" aria-pressed="${gi === 0 && i === 0}"><span class="sidebar-row-content">${label}<span class="sidebar-label-color" aria-hidden="true">${label}</span></span></button>`).join('')}</section>`).join('')}</div></div></nav>`;
  const script = `const sidebar=document.querySelector('.active-sidebar');
const rows=[...sidebar.querySelectorAll('.sidebar-row')];
const dot=sidebar.querySelector('.sidebar-dot');
let selected=0,hovered=null,focused=null;
${travel}
function positionDot(){moveDot(dot,rows[hovered??focused??selected]);}
function render(){const active=hovered??focused??selected;rows.forEach((row,i)=>{row.dataset.active=String(i===active);row.setAttribute('aria-pressed',String(i===selected));});positionDot();}
rows.forEach((row,i)=>{
 row.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=i;render();}});
 row.addEventListener('pointerleave',()=>{hovered=null;render();});
 row.addEventListener('focus',()=>{focused=i;render();});
 row.addEventListener('blur',()=>{focused=null;render();});
 row.addEventListener('click',()=>{selected=i;render();});
 row.addEventListener('keydown',event=>{const next=event.key==='ArrowDown'?(i+1)%rows.length:event.key==='ArrowUp'?(i-1+rows.length)%rows.length:event.key==='Home'?0:event.key==='End'?rows.length-1:-1;if(next<0)return;event.preventDefault();hovered=null;rows[next].focus();});
});
render();requestAnimationFrame(()=>{dot.dataset.ready='';});
new ResizeObserver(positionDot).observe(sidebar.querySelector('.sidebar-content'));
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',positionDot);
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',positionDot);
new MutationObserver(positionDot).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','style']});`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';
import {useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
${shadcn ? "import {Button} from '@/components/ui/button';" : ''}
const groups=${JSON.stringify(groups)};
${travel.replace('function moveDot(dot,row)', 'function moveDot(dot:HTMLElement,row:HTMLElement)')}
export function SidebarActiveState(){
 const [selected,setSelected]=useState(0),[hovered,setHovered]=useState<number|null>(null),[focused,setFocused]=useState<number|null>(null);
 const refs=useRef<(HTMLButtonElement|null)[]>([]),dotRef=useRef<HTMLSpanElement>(null),contentRef=useRef<HTMLDivElement>(null);const active=hovered??focused??selected;let offset=0;
 useLayoutEffect(()=>{const dot=dotRef.current,content=contentRef.current;if(!dot||!content)return;const position=()=>{const row=refs.current[active];if(!row)return;moveDot(dot,row);};position();const frame=requestAnimationFrame(()=>{dot.dataset.ready='';});const observer=new ResizeObserver(position);observer.observe(content);const media=matchMedia('(prefers-reduced-motion:reduce)'),theme=matchMedia('(prefers-color-scheme:dark)');media.addEventListener('change',position);theme.addEventListener('change',position);const themeObserver=new MutationObserver(position);themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','style']});return ()=>{cancelAnimationFrame(frame);observer.disconnect();media.removeEventListener('change',position);theme.removeEventListener('change',position);themeObserver.disconnect();};},[active]);
 return <nav className="active-sidebar" aria-label="Motion playground"><style>{${JSON.stringify(css)}}</style><div className="active-sidebar-scroll"><div className="sidebar-content" ref={contentRef}><span className="sidebar-dot" ref={dotRef} aria-hidden="true"/>{groups.map(group=>{const start=offset;offset+=group.items.length;return <section className="sidebar-group" key={group.title} style={{'--section-light':group.color,'--section-dark':group.dark} as CSSProperties}><h2 className="sidebar-heading"><svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={group.icon}/></svg>{group.title}</h2>{group.items.map((label,i)=>{const index=start+i;return <${tag} ${shadcn ? 'variant="ghost"' : ''} type="button" className="sidebar-row" key={label} ref={element=>{refs.current[index]=element;}} data-active={active===index} aria-pressed={selected===index} onPointerEnter={event=>{if(event.pointerType==='mouse')setHovered(index);}} onPointerLeave={()=>setHovered(null)} onFocus={()=>setFocused(index)} onBlur={()=>setFocused(null)} onClick={()=>setSelected(index)} onKeyDown={event=>{const count=groups.reduce((n,g)=>n+g.items.length,0);const next=event.key==='ArrowDown'?(index+1)%count:event.key==='ArrowUp'?(index-1+count)%count:event.key==='Home'?0:event.key==='End'?count-1:-1;if(next<0)return;event.preventDefault();setHovered(null);refs.current[next]?.focus();}}><span className="sidebar-row-content">{label}<span className="sidebar-label-color" aria-hidden="true">{label}</span></span></${tag}>;})}</section>;})}</div></div></nav>;
}`;
  };
  const native = `// Requires react-native-svg alongside react-native-reanimated.
import {useEffect,useRef,useState} from 'react';
import {Pressable,ScrollView,Text,View,useColorScheme,type LayoutChangeEvent} from 'react-native';
import Svg,{Path} from 'react-native-svg';
import Animated,{cancelAnimation,Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withDelay,withSequence,withTiming} from 'react-native-reanimated';
const groups=${JSON.stringify(groups)};
function SidebarRow({label,color,muted,active,onPress,onLayout}:{label:string;color:string;muted:string;active:boolean;onPress:()=>void;onLayout:(event:LayoutChangeEvent)=>void}){
 const [width,setWidth]=useState(0);const progress=useSharedValue(active?1:0),tint=useSharedValue(active?1:0);const reduced=useReducedMotion();
 useEffect(()=>{cancelAnimation(progress);cancelAnimation(tint);const ease=Easing.bezier(.22,1,.36,1);progress.value=reduced?(active?1:0):withDelay(active?260:0,withTiming(active?1:0,{duration:active?180:160,easing:ease}));tint.value=reduced?(active?1:0):withDelay(active?340:60,withTiming(active?1:0,{duration:160,easing:ease}));},[active,reduced,progress,tint]);
 const content=useAnimatedStyle(()=>({transform:[{translateX:12*progress.value}]}));
 const reveal=useAnimatedStyle(()=>({width:width*tint.value}));
 return <Pressable accessibilityRole="button" accessibilityState={{selected:active}} onPress={onPress} onLayout={onLayout} style={{minHeight:44,justifyContent:'center'}}><Animated.View onLayout={event=>setWidth(event.nativeEvent.layout.width)} style={[{alignSelf:'flex-start'},content]}><Text style={{fontSize:13,color:muted}}>{label}</Text><Animated.View pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[{position:'absolute',left:0,top:0,bottom:0,overflow:'hidden'},reveal]}><Text numberOfLines={1} style={{fontSize:13,color,width}}>{label}</Text></Animated.View></Animated.View></Pressable>;
}
export function SidebarActiveState(){
 const dark=useColorScheme()==='dark';const palette=dark?{bg:'#191c20',ink:'#edf0f4',muted:'#adb5c0'}:{bg:'#fafaf8',ink:'#30332f',muted:'#686b65'};
 const [selected,setSelected]=useState(groups[0].items[0]),[ready,setReady]=useState(false);const reduced=useReducedMotion();
 const positions=useRef<Record<string,number>>({}),destination=useRef(''),x=useSharedValue(0),y=useSharedValue(0),color=useSharedValue(dark?'#a5b8ff':'#4964b2');
 const move=(label:string,accent:string)=>{const target=positions.current[label];if(target===undefined)return;const next=label+':'+target+':'+accent;if(destination.current===next&&!reduced)return;destination.current=next;cancelAnimation(x);cancelAnimation(y);cancelAnimation(color);if(reduced||!ready||Math.abs(y.value-target)<.1){x.value=0;y.value=target;color.value=accent;}else{const ease=Easing.bezier(.22,1,.36,1);x.value=withSequence(withTiming(-6,{duration:70,easing:ease}),withDelay(204,withTiming(0,{duration:106,easing:ease})));y.value=withDelay(70,withTiming(target,{duration:150,easing:ease}));color.value=withDelay(70,withTiming(accent,{duration:150}));}setReady(true);};
 useEffect(()=>{const group=groups.find(g=>g.items.includes(selected));if(group)move(selected,dark?group.dark:group.color);},[dark]);
 const dot=useAnimatedStyle(()=>({transform:[{translateX:x.value},{translateY:y.value}],backgroundColor:color.value}));
 return <ScrollView accessibilityLabel="Motion playground" style={{width:320,maxHeight:400,backgroundColor:palette.bg,flexGrow:0}} contentContainerStyle={{paddingHorizontal:24,paddingTop:22,paddingBottom:12}}><View style={{position:'relative'}}><Animated.View pointerEvents="none" style={[{position:'absolute',top:0,left:0,width:4,height:4,borderRadius:2,opacity:ready?1:0},dot]}/>{groups.flatMap((group,gi)=>[<View key={group.title} style={{flexDirection:'row',alignItems:'center',gap:8,marginBottom:8,marginTop:gi===0?0:28}}><Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={dark?group.dark:group.color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" accessible={false}><Path d={group.icon}/></Svg><Text style={{fontSize:13,color:palette.ink}}>{group.title}</Text></View>,...group.items.map(label=><SidebarRow key={label} label={label} color={dark?group.dark:group.color} muted={palette.muted} active={selected===label} onPress={()=>{setSelected(label);move(label,dark?group.dark:group.color);}} onLayout={event=>{const {y:top,height}=event.nativeEvent.layout;positions.current[label]=top+(height-4)/2;if(selected===label)move(label,dark?group.dark:group.color);}}/>)])}</View></ScrollView>;
}`;
  return {'html-css':htmlExample(markup,css,script),scss:css,shadcn:react(true),'react-motion':react(false),'react-native':native};
}
