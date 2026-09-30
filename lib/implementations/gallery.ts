import type { CodeTarget } from '../blueprints';
import { galleryImages, galleryTiles } from '../gallery-images';
import { htmlExample } from './source';

export const galleryCss = `.focus-demo { position:relative;width:540px;max-width:100%;color:var(--stage-ink,#252b34);font:12px/1.5 system-ui,sans-serif; }
.focus-viewport { position:relative;height:340px;overflow:auto;overscroll-behavior:contain;border-radius:12px;background:var(--stage-bg,#fafafa);isolation:isolate; }
.focus-grid { display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:96px;gap:6px;padding:28px; }
.focus-card { position:relative;z-index:0;display:block;grid-column:span 2;min-width:0;min-height:44px;padding:0;border:0;border-radius:4px;background:#d7dde0;cursor:zoom-in;transform-origin:center;transition:transform 500ms cubic-bezier(.22,1,.36,1),filter 240ms ease-out,opacity 240ms ease-out; }
.focus-card:nth-child(4),.focus-card:nth-child(5) { grid-column:span 1; }
.focus-card:nth-child(6) { grid-column:span 4; }
.focus-card img { display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit;pointer-events:none; }
.focus-card[aria-pressed="true"] { z-index:2;cursor:zoom-out;transform:translate(var(--focus-x,0px),var(--focus-y,0px)) scale(var(--focus-scale,1.65));transition-timing-function:cubic-bezier(.22,1,.36,1),ease-out,ease-out; }
.focus-grid[data-focusing="true"] .focus-card[aria-pressed="false"] { filter:blur(3px);opacity:.55; }
.focus-card:focus-visible { outline:2px solid var(--stage-link,#175bc5);outline-offset:3px; }
.focus-hint { margin:12px 0 0;text-align:center;color:var(--stage-muted,#596170); }
.focus-viewport[data-covered="true"] { overflow:hidden; }
.focus-cover { position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;overflow:hidden;background:var(--stage-bg,#fafafa); }
.focus-cover[hidden] { display:none; }
.focus-cover-image { display:block;width:100%;height:100%;object-fit:cover; }
.focus-close { position:absolute;top:12px;right:12px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:#111c;color:white;font:28px/1 system-ui;cursor:pointer; }
.focus-close:focus-visible { outline:2px solid white;outline-offset:3px; }
@media(max-width:420px) { .focus-grid { padding:22px;gap:5px;grid-auto-rows:80px;grid-template-columns:repeat(4,minmax(0,1fr)); } .focus-card:nth-child(4),.focus-card:nth-child(5) { grid-column:span 2; } .focus-viewport { height:300px; } .focus-close { width:52px;height:52px; } }
@media(prefers-reduced-motion:reduce) { .focus-card { transition:none; } .focus-grid[data-focusing="true"] .focus-card[aria-pressed="false"] { filter:none;opacity:.65; } }`;

// Geometry is read before changing state, so transformed bounds never compound.
export const galleryGeometry = `function zoomGeometry(card,viewport){
 const width=card.offsetWidth,height=card.offsetHeight;
 const x=card.offsetLeft-viewport.scrollLeft,y=card.offsetTop-viewport.scrollTop;
 const scale=Math.max(1,Math.min(1.65,(viewport.clientWidth-24)/width,(viewport.clientHeight-24)/height));
 const marginX=width*(scale-1)/2,marginY=height*(scale-1)/2;
 return {x:Math.max(12+marginX-x,Math.min(0,viewport.clientWidth-12-marginX-x-width)),y:Math.max(12+marginY-y,Math.min(0,viewport.clientHeight-12-marginY-y-height)),scale};
}`;

// Convert the visible (possibly hovered and camera-scaled) tile into local pixels.
export const galleryCoverGeometry = `function coverGeometry(card,viewport){
 const photo=card.getBoundingClientRect(),area=viewport.getBoundingClientRect();
 const scaleX=area.width/viewport.offsetWidth,scaleY=area.height/viewport.offsetHeight;
 return {left:(photo.left-area.left)/scaleX,top:(photo.top-area.top)/scaleY+viewport.scrollTop,width:photo.width/scaleX,height:photo.height/scaleY,borderRadius:4};
}`;

export function galleryCode(): Record<CodeTarget, string> {
  const images = galleryTiles.map(index => galleryImages[index]);
  const markup = `<div class="focus-demo">
 <div class="focus-viewport"><div class="focus-grid" data-focusing="false">${images.map(image => `
  <button class="focus-card" type="button" aria-pressed="false" aria-expanded="false" aria-label="Open ${image.name.toLowerCase()}"><img src="${image.src}" alt="${image.name}" width="720" height="480" draggable="false"></button>`).join('')}
 </div><section class="focus-cover" role="region" aria-label="Expanded photo" aria-hidden="true" inert hidden><img class="focus-cover-image" src="${images[0].src}" alt="${images[0].name}" width="720" height="480"><button class="focus-close" type="button" aria-label="Close photo">×</button></section></div>
 <p class="focus-hint">Hover to explore · Click to fill the gallery · Esc to restore</p>
</div>`;
  const script = `const root=document.querySelector('.focus-demo');
const viewport=root.querySelector('.focus-viewport');const grid=root.querySelector('.focus-grid');
const cards=[...grid.querySelectorAll('.focus-card')];
const cover=root.querySelector('.focus-cover'),coverImage=cover.querySelector('img'),closeButton=cover.querySelector('button');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');let active=null,opened=null,animations=[];
${galleryGeometry}
${galleryCoverGeometry}
function select(card){
 active=card;grid.dataset.focusing=String(!!card);
 const geometry=card?zoomGeometry(card,viewport):null;
 cards.forEach(item=>item.setAttribute('aria-pressed',String(item===card)));
 if(card){card.style.setProperty('--focus-x',geometry.x+'px');card.style.setProperty('--focus-y',geometry.y+'px');card.style.setProperty('--focus-scale',geometry.scale);}
}
function openPhoto(card){
 const from=coverGeometry(card,viewport);
 opened=card;select(null);const image=card.querySelector('img');coverImage.src=image.src;coverImage.alt=image.alt;
 card.setAttribute('aria-expanded','true');
 cover.style.top=viewport.scrollTop+'px';viewport.dataset.covered='true';cover.hidden=false;cover.inert=false;cover.setAttribute('aria-hidden','false');
 grid.inert=true;grid.setAttribute('aria-hidden','true');closeButton.focus({preventScroll:true});
 animations.forEach(animation=>animation.cancel());animations=[];
 if(!reduced.matches){animations=[cover.animate([
  {left:from.left/viewport.clientWidth*100+'%',top:from.top/viewport.clientHeight*100+'%',width:from.width/viewport.clientWidth*100+'%',height:from.height/viewport.clientHeight*100+'%',borderRadius:from.borderRadius+'px'},
  {left:'0px',top:viewport.scrollTop+'px',width:'100%',height:'100%',borderRadius:'0px'}
 ],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'}),closeButton.animate([{opacity:0},{opacity:1}],{duration:160,delay:280,easing:'ease-out',fill:'backwards'})];}
}
function closePhoto(){
 const previous=opened;previous?.setAttribute('aria-expanded','false');opened=null;animations.forEach(animation=>animation.cancel());animations=[];
 cover.hidden=true;cover.inert=true;cover.setAttribute('aria-hidden','true');grid.inert=false;grid.removeAttribute('aria-hidden');viewport.dataset.covered='false';select(null);
 previous?.focus({preventScroll:true});
}
cards.forEach(card=>{
 card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!opened)select(card);});
 card.addEventListener('pointerleave',()=>{if(active===card&&!opened)select(null);});
 card.addEventListener('click',()=>openPhoto(card));
});
closeButton.addEventListener('click',closePhoto);
root.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();if(opened)closePhoto();else select(null);}});
grid.addEventListener('focusout',event=>{if(!grid.contains(event.relatedTarget))select(null);});
viewport.addEventListener('scroll',()=>{if(!opened)select(null);},{passive:true});
const resizeObserver=new ResizeObserver(()=>{select(null);if(opened)animations.forEach(animation=>animation.finish());});resizeObserver.observe(viewport);
reduced.addEventListener('change',()=>{if(reduced.matches){animations.forEach(animation=>animation.cancel());animations=[];}});
// Disconnect resizeObserver if the demo is removed by your application.`;

  const react = (shadcn: boolean) => `'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
${shadcn ? "import {Button} from '@/components/ui/button';" : ''}
const PhotoButton=${shadcn ? 'motion.create(Button)' : 'motion.button'};

const images=${JSON.stringify(images.map(({ name, src }) => ({ name, src })), null, 2)};
${galleryGeometry.replace('zoomGeometry(card,viewport)', 'zoomGeometry(card:HTMLButtonElement,viewport:HTMLDivElement)')}
${galleryCoverGeometry.replace('coverGeometry(card,viewport)', 'coverGeometry(card:HTMLButtonElement,viewport:HTMLDivElement)')}

export function GalleryFocusZoom(){
 const viewport=useRef<HTMLDivElement>(null);const origin=useRef<HTMLButtonElement|null>(null);const closeButton=useRef<HTMLButtonElement>(null);
 const [selection,setSelection]=useState<{index:number;x:number;y:number;scale:number}|null>(null);
 const [opened,setOpened]=useState<{index:number;top:number;from:ReturnType<typeof coverGeometry>}|null>(null);
 const reduced=useReducedMotion();
 const restore=()=>setSelection(null);
 function select(index:number,card:HTMLButtonElement){if(!viewport.current)return;setSelection({index,...zoomGeometry(card,viewport.current)});}
 function openPhoto(index:number,card:HTMLButtonElement){if(!viewport.current)return;const from=coverGeometry(card,viewport.current);origin.current=card;restore();setOpened({index,top:viewport.current.scrollTop,from});}
 function closePhoto(){setOpened(null);restore();}
 useEffect(()=>{if(opened)closeButton.current?.focus({preventScroll:true});else origin.current?.focus({preventScroll:true});},[opened]);
 useEffect(()=>{const observer=new ResizeObserver(()=>setSelection(null));if(viewport.current)observer.observe(viewport.current);return()=>observer.disconnect();},[]);
 return <div className="focus-demo" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();if(opened)closePhoto();else restore();}}}>
  <style>{${JSON.stringify(galleryCss)}}</style>
  <div className="focus-viewport" ref={viewport} data-covered={!!opened} onScroll={()=>{if(!opened)restore();}}>
   <div className="focus-grid" data-focusing={!!selection} inert={!!opened} aria-hidden={opened?true:undefined} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))restore();}}>
    {images.map((image,index)=>{const selected=selection?.index===index;const blurred=!!selection&&!selected;
     return <PhotoButton key={index} type="button" className="focus-card" aria-pressed={selected} aria-expanded={opened?.index===index} aria-label={'Open '+image.name.toLowerCase()} initial={false} animate={{x:selected?selection.x:0,y:selected?selection.y:0,scale:selected?selection.scale:1,filter:blurred&&!reduced?'blur(3px)':'blur(0px)',opacity:blurred?(reduced?.65:.55):1}} transition={{duration:reduced?0:.5,ease:[.22,1,.36,1],filter:{duration:reduced?0:.24},opacity:{duration:reduced?0:.24}}} style={{transition:'none',zIndex:selected?2:1}} onPointerEnter={event=>{if(event.pointerType==='mouse'&&!opened)select(index,event.currentTarget);}} onPointerLeave={()=>{if(selected&&!opened)restore();}} onClick={event=>openPhoto(index,event.currentTarget)}>
      <img src={image.src} alt={image.name} width={720} height={480} draggable={false} />
     </PhotoButton>;
    })}
   </div>
   {opened&&<motion.section className="focus-cover" role="region" aria-label="Expanded photo" initial={reduced?false:opened.from} animate={{left:0,top:opened.top,width:'100%',height:'100%',borderRadius:0}} transition={{duration:reduced?0:.5,ease:[.22,1,.36,1]}}>
    <img className="focus-cover-image" src={images[opened.index].src} alt={images[opened.index].name} width={720} height={480} />
    <PhotoButton ref={closeButton} type="button" className="focus-close" aria-label="Close photo" initial={{opacity:reduced?1:0}} animate={{opacity:1}} transition={{duration:reduced?0:.16,delay:reduced?0:.28,ease:'easeOut'}} onClick={closePhoto}>×</PhotoButton>
   </motion.section>}
  </div>
  <p className="focus-hint">Hover to explore · Click to fill the gallery · Esc to restore</p>
 </div>;
}`;

  const native = `import {useEffect,useRef,useState} from 'react';
import {Image,Pressable,ScrollView,Text,View} from 'react-native';
import Animated,{Easing,useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';

const images=${JSON.stringify(images.map(({ name, src }) => ({ name, src })))};
type PhotoBounds={left:number;top:number;width:number;height:number};
export function GalleryFocusZoom(){
 const [width,setWidth]=useState(300);const tileWidth=(width-72)/3;
 const positions=useRef<PhotoBounds[]>([]);const scrollTop=useRef(0);
 const [opened,setOpened]=useState<({index:number}&PhotoBounds)|null>(null);
 const reduced=useReducedMotion();const progress=useSharedValue(0);
 const coverStyle=useAnimatedStyle(()=>{const p=progress.value;return {left:(opened?.left??0)*(1-p),top:(opened?.top??0)*(1-p),width:(opened?.width??width)+(width-(opened?.width??width))*p,height:(opened?.height??300)+(300-(opened?.height??300))*p,borderRadius:4*(1-p)};});
 useEffect(()=>{if(opened)progress.value=withTiming(1,{duration:reduced?0:500,easing:Easing.bezier(.22,1,.36,1)});},[opened,reduced,progress]);
 function openPhoto(index:number){const bounds=positions.current[index];if(!bounds)return;progress.value=reduced?1:0;setOpened({index,...bounds,top:bounds.top-scrollTop.current});}
 return <View style={{width:'100%',maxWidth:540}}><View onLayout={event=>setWidth(event.nativeEvent.layout.width)} style={{height:300,borderRadius:12,overflow:'hidden'}}>
  <ScrollView scrollEnabled={!opened} onScroll={event=>{scrollTop.current=event.nativeEvent.contentOffset.y;}} scrollEventThrottle={16} accessibilityElementsHidden={!!opened} importantForAccessibility={opened?'no-hide-descendants':'auto'} contentContainerStyle={{padding:30}}><View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{images.map((image,index)=><Pressable key={index} onLayout={event=>{const {x,y,width,height}=event.nativeEvent.layout;positions.current[index]={left:x+30,top:y+30,width,height};}} accessibilityRole="button" accessibilityLabel={'Open '+image.name} accessibilityState={{expanded:opened?.index===index}} onPress={()=>openPhoto(index)}><Image source={{uri:image.src}} style={{width:tileWidth,height:86,borderRadius:4}} resizeMode="cover"/></Pressable>)}</View></ScrollView>
  {opened&&<Animated.View style={[{position:'absolute',overflow:'hidden'},coverStyle]}><Image source={{uri:images[opened.index].src}} accessibilityLabel={images[opened.index].name} style={{width:'100%',height:'100%'}} resizeMode="cover"/><Pressable accessibilityRole="button" accessibilityLabel="Close photo" onPress={()=>setOpened(null)} style={{position:'absolute',top:12,right:12,width:44,height:44,borderRadius:22,backgroundColor:'#111c',alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontSize:28}}>×</Text></Pressable></Animated.View>}
 </View><Text style={{marginTop:12,textAlign:'center'}}>Tap a photo to fill the gallery</Text></View>;
}`;
  return { 'html-css': htmlExample(markup, galleryCss, script), scss: galleryCss, 'react-motion': react(false), shadcn: react(true), 'react-native': native };
}
