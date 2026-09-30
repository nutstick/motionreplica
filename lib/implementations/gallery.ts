import type { CodeTarget } from '../blueprints';
import { galleryImages, galleryTiles } from '../gallery-images';
import { htmlExample } from './source';

export const galleryCss = `.focus-demo { position:relative;width:540px;max-width:100%;color:var(--stage-ink,#252b34);font:12px/1.5 system-ui,sans-serif; }
.focus-viewport { position:relative;height:340px;overflow:auto;overscroll-behavior:contain;border-radius:12px;background:var(--stage-bg,#fafafa);isolation:isolate; }
.focus-grid { display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:96px;gap:6px;padding:28px; }
.focus-card { position:relative;z-index:0;display:block;grid-column:span 2;min-width:0;min-height:44px;padding:0;border:0;border-radius:4px;background:#d7dde0;cursor:zoom-in;transform-origin:center;transition:transform 500ms cubic-bezier(.22,1,.36,1),filter 240ms ease-out,opacity 240ms ease-out,z-index 500ms step-end; }
.focus-card:nth-child(4),.focus-card:nth-child(5) { grid-column:span 1; }
.focus-card:nth-child(6) { grid-column:span 4; }
.focus-card img { display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit;pointer-events:none; }
.focus-card[aria-pressed="true"] { z-index:2;cursor:zoom-out;transform:translate(var(--focus-x,0px),var(--focus-y,0px)) scale(var(--focus-scale,1.65));transition-timing-function:cubic-bezier(.22,1,.36,1),ease-out,ease-out,step-start; }
.focus-grid[data-focusing="true"] .focus-card[aria-pressed="false"] { filter:blur(3px);opacity:.55; }
.focus-card:focus-visible { outline:2px solid var(--stage-link,#175bc5);outline-offset:3px; }
.focus-hint { margin:12px 0 0;text-align:center;color:var(--stage-muted,#596170); }
@media(max-width:420px) { .focus-grid { padding:22px;gap:5px;grid-auto-rows:80px;grid-template-columns:repeat(4,minmax(0,1fr)); } .focus-card:nth-child(4),.focus-card:nth-child(5) { grid-column:span 2; } .focus-viewport { height:300px; } }
@media(prefers-reduced-motion:reduce) { .focus-card { transition:none; } .focus-grid[data-focusing="true"] .focus-card[aria-pressed="false"] { filter:none;opacity:.65; } }`;

// Geometry is read before changing state, so transformed bounds never compound.
export const galleryGeometry = `function zoomGeometry(card,viewport){
 const width=card.offsetWidth,height=card.offsetHeight;
 const x=card.offsetLeft-viewport.scrollLeft,y=card.offsetTop-viewport.scrollTop;
 const scale=Math.max(1,Math.min(1.65,(viewport.clientWidth-24)/width,(viewport.clientHeight-24)/height));
 const marginX=width*(scale-1)/2,marginY=height*(scale-1)/2;
 return {x:Math.max(12+marginX-x,Math.min(0,viewport.clientWidth-12-marginX-x-width)),y:Math.max(12+marginY-y,Math.min(0,viewport.clientHeight-12-marginY-y-height)),scale};
}`;

export function galleryCode(): Record<CodeTarget, string> {
  const images = galleryTiles.map(index => galleryImages[index]);
  const markup = `<div class="focus-demo">
 <div class="focus-viewport"><div class="focus-grid" data-focusing="false">${images.map(image => `
  <button class="focus-card" type="button" aria-pressed="false" aria-label="Enlarge ${image.name.toLowerCase()}"><img src="${image.src}" alt="${image.name}" width="720" height="480" draggable="false"></button>`).join('')}
 </div></div>
 <p class="focus-hint">Hover to explore · Tap to hold · Esc to restore</p>
</div>`;
  const script = `const root=document.querySelector('.focus-demo');
const viewport=root.querySelector('.focus-viewport');const grid=root.querySelector('.focus-grid');
const cards=[...grid.querySelectorAll('.focus-card')];let active=null,pinned=false;
${galleryGeometry}
function select(card,hold=false){
 active=card;pinned=!!card&&hold;grid.dataset.focusing=String(!!card);
 const geometry=card?zoomGeometry(card,viewport):null;
 cards.forEach(item=>{const selected=item===card;item.setAttribute('aria-pressed',String(selected));item.setAttribute('aria-label',(selected?'Restore ':'Enlarge ')+item.querySelector('img').alt.toLowerCase());});
 if(card){card.style.setProperty('--focus-x',geometry.x+'px');card.style.setProperty('--focus-y',geometry.y+'px');card.style.setProperty('--focus-scale',geometry.scale);}
}
cards.forEach(card=>{
 card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!pinned)select(card);});
 card.addEventListener('pointerleave',()=>{if(active===card&&!pinned)select(null);});
 card.addEventListener('click',()=>select(active===card&&pinned?null:card,true));
});
root.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();select(null);}});
grid.addEventListener('focusout',event=>{if(!grid.contains(event.relatedTarget))select(null);});
viewport.addEventListener('scroll',()=>select(null),{passive:true});
viewport.addEventListener('click',event=>{if(!event.target.closest('.focus-card'))select(null);});
const resizeObserver=new ResizeObserver(()=>select(null));resizeObserver.observe(viewport);
// Disconnect resizeObserver if the demo is removed by your application.`;

  const react = (shadcn: boolean) => `'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
${shadcn ? "import {Button} from '@/components/ui/button';" : ''}
const PhotoButton=${shadcn ? 'motion.create(Button)' : 'motion.button'};

const images=${JSON.stringify(images.map(({ name, src }) => ({ name, src })), null, 2)};
${galleryGeometry.replace('zoomGeometry(card,viewport)', 'zoomGeometry(card:HTMLButtonElement,viewport:HTMLDivElement)')}

export function GalleryFocusZoom(){
 const viewport=useRef<HTMLDivElement>(null);const pinned=useRef(false);
 const [selection,setSelection]=useState<{index:number;x:number;y:number;scale:number}|null>(null);
 const reduced=useReducedMotion();
 const restore=()=>{pinned.current=false;setSelection(null);};
 function select(index:number,card:HTMLButtonElement,hold=false){if(!viewport.current)return;pinned.current=hold;setSelection({index,...zoomGeometry(card,viewport.current)});}
 useEffect(()=>{const observer=new ResizeObserver(()=>{pinned.current=false;setSelection(null);});if(viewport.current)observer.observe(viewport.current);return()=>observer.disconnect();},[]);
 return <div className="focus-demo" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();restore();}}}>
  <style>{${JSON.stringify(galleryCss)}}</style>
  <div className="focus-viewport" ref={viewport} onScroll={restore} onClick={event=>{if(!(event.target as HTMLElement).closest('.focus-card'))restore();}}>
   <div className="focus-grid" data-focusing={!!selection} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))restore();}}>
    {images.map((image,index)=>{const selected=selection?.index===index;const blurred=!!selection&&!selected;
     return <PhotoButton key={index} type="button" className="focus-card" aria-pressed={selected} aria-label={(selected?'Restore ':'Enlarge ')+image.name.toLowerCase()} initial={false} animate={{x:selected?selection.x:0,y:selected?selection.y:0,scale:selected?selection.scale:1,filter:blurred&&!reduced?'blur(3px)':'blur(0px)',opacity:blurred?(reduced?.65:.55):1}} transition={{duration:reduced?0:.5,ease:[.22,1,.36,1],filter:{duration:reduced?0:.24},opacity:{duration:reduced?0:.24}}} style={{transition:'none',zIndex:selected?2:1}} onPointerEnter={event=>{if(event.pointerType==='mouse'&&!pinned.current)select(index,event.currentTarget);}} onPointerLeave={()=>{if(selected&&!pinned.current)restore();}} onClick={event=>{if(selected&&pinned.current)restore();else select(index,event.currentTarget,true);}}>
      <img src={image.src} alt={image.name} width={720} height={480} draggable={false} />
     </PhotoButton>;
    })}
   </div>
  </div>
  <p className="focus-hint">Hover to explore · Tap to hold · Esc to restore</p>
 </div>;
}`;

  const native = `import {useEffect,useState} from 'react';
import {Image,Pressable,Text,View,useWindowDimensions} from 'react-native';
import Animated,{Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';

const images=${JSON.stringify(images.map(({ name, src }) => ({ name, src })))};
function Photo({image,selected,dimmed,onPress,width}:{image:typeof images[number];selected:boolean;dimmed:boolean;onPress:()=>void;width:number}){
 const reduced=useReducedMotion();const scale=useSharedValue(1);const opacity=useSharedValue(1);
 // Parent reserves margins around the grid so a lifted tile stays visible.
 useEffect(()=>{scale.value=withTiming(selected?1.3:1,{duration:reduced?0:500,easing:Easing.bezier(.22,1,.36,1)});opacity.value=withTiming(dimmed?.55:1,{duration:reduced?0:240});},[selected,dimmed,reduced,scale,opacity]);
 const style=useAnimatedStyle(()=>({transform:[{scale:scale.value}],opacity:opacity.value}));
 return <View style={{width,height:86,zIndex:selected?2:1}}><Animated.View style={style}><Pressable accessibilityRole="button" accessibilityState={{selected}} accessibilityLabel={(selected?'Restore ':'Enlarge ')+image.name} onPress={onPress}><Image source={{uri:image.src}} accessibilityLabel={image.name} style={{width,height:86,borderRadius:4}} resizeMode="cover"/></Pressable></Animated.View></View>;
}
export function GalleryFocusZoom(){
 const [selected,setSelected]=useState<number|null>(null);const {width}=useWindowDimensions();const tileWidth=(Math.min(width-32,540)-72)/3;
 return <View style={{width:'100%',maxWidth:540,padding:30}}><View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{images.map((image,index)=><Photo key={index} image={image} width={tileWidth} selected={selected===index} dimmed={selected!==null&&selected!==index} onPress={()=>setSelected(selected===index?null:index)}/>)}</View><Text style={{marginTop:24,textAlign:'center'}}>Tap a photo to enlarge or restore</Text></View>;
}`;
  return { 'html-css': htmlExample(markup, galleryCss, script), scss: galleryCss, 'react-motion': react(false), shadcn: react(true), 'react-native': native };
}
