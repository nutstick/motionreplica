import type { BlueprintSeed, CodeTarget } from '../blueprints';
import { htmlExample } from './source';

type Code = Record<CodeTarget, string>;

export function magneticCode(seed: BlueprintSeed): Code {
  const limit = seed.preview === 'cursor' ? 6 : 10;
  const label =
    seed.preview === 'cursor'
      ? 'View project'
      : seed.title === 'Magnetic editorial'
        ? 'Read the story'
        : 'Explore';
  const duration = Number.parseFloat(seed.timing);
  const css = `.magnet-region { display: inline-block; padding: 16px; }
.magnet-control { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 140px; padding: 12px 20px; border: 0; border-radius: 6px; background: #175bc5; color: white; font: 14px system-ui; cursor: pointer; transform: translate(var(--x,0px),var(--y,0px)); transition: transform ${duration}ms cubic-bezier(.16,1,.3,1); }
.magnet-control span { display: block; transform: translate(calc(var(--x,0px) * -.2),calc(var(--y,0px) * -.2)); transition: transform ${duration}ms cubic-bezier(.16,1,.3,1); }
.magnet-control:focus-visible { outline: 2px solid #175bc5; outline-offset: 5px; }
@media (prefers-reduced-motion: reduce) { .magnet-control, .magnet-control span { transform: none; transition: none; } }`;
  const script = `const region = document.querySelector('.magnet-region');
const control = region.querySelector('button');
const reset = () => { control.style.setProperty('--x','0px'); control.style.setProperty('--y','0px'); };
region.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bounds = region.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2))) * ${limit};
  const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2))) * ${limit};
  control.style.setProperty('--x', x + 'px'); control.style.setProperty('--y', y + 'px');
});
region.addEventListener('pointerleave',reset);
region.addEventListener('pointercancel',reset);`;
  const react = (shadcn: boolean) => `'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\nconst MagneticSurface = motion.create(Button);" : 'const MagneticSurface = motion.button;'}

export function MagneticControl({ onPress }: { onPress: () => void }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const reset = () => setOffset({ x: 0, y: 0 });
  return <span style={{ display: 'inline-block', padding: 16 }} onPointerLeave={reset} onPointerCancel={reset} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({ x: Math.max(-1,Math.min(1,(event.clientX-bounds.left-bounds.width/2)/(bounds.width/2)))*${limit}, y: Math.max(-1,Math.min(1,(event.clientY-bounds.top-bounds.height/2)/(bounds.height/2)))*${limit} });
  }}>
    <MagneticSurface type="button" onClick={onPress} animate={reduced ? { x: 0, y: 0 } : offset} transition={{ duration: ${duration / 1000}, ease: [.16,1,.3,1] }} style={{ minHeight: 44, minWidth: 140, padding: '12px 20px', borderRadius: 6 }}>
      <motion.span animate={{ x: reduced ? 0 : -offset.x * .2, y: reduced ? 0 : -offset.y * .2 }} transition={{ duration: ${duration / 1000} }}>${label}</motion.span>
    </MagneticSurface>
  </span>;
}`;
  return {
    'html-css': htmlExample(
      `<span class="magnet-region"><button class="magnet-control" type="button"><span>${label}</span></button></span>`,
      css,
      script,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

// Native adaptation: the surface follows a touch within a fixed region, then returns home.
export function MagneticControl({ onPress }: { onPress: () => void }) {
  const [size, setSize] = useState({ width: 172, height: 76 });
  const x = useSharedValue(0); const y = useSharedValue(0);
  const reduced = useReducedMotion();
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { translateY: y.value }] }));
  const label = useAnimatedStyle(() => ({ transform: [{ translateX: -x.value * .2 }, { translateY: -y.value * .2 }] }));
  function reset() { x.value = withTiming(0,{duration:reduced?0:${duration}}); y.value = withTiming(0,{duration:reduced?0:${duration}}); }
  return <View onLayout={event => setSize(event.nativeEvent.layout)} onTouchEnd={reset} onTouchCancel={reset} onTouchMove={event => {
    if(reduced) return;
    x.value = withTiming(Math.max(-1,Math.min(1,(event.nativeEvent.locationX-size.width/2)/(size.width/2)))*${limit},{duration:${duration}});
    y.value = withTiming(Math.max(-1,Math.min(1,(event.nativeEvent.locationY-size.height/2)/(size.height/2)))*${limit},{duration:${duration}});
  }} style={{ alignSelf:'flex-start', padding:16 }}>
    <Animated.View style={style}><Pressable accessibilityRole="button" onPress={onPress} style={{ minWidth:140,minHeight:44,padding:12,alignItems:'center',justifyContent:'center',backgroundColor:'#175bc5',borderRadius:6 }}>
      <Animated.View style={label}><Text style={{color:'white'}}>${label}</Text></Animated.View>
    </Pressable></Animated.View>
  </View>;
}`,
  };
}

export function rippleCode(): Code {
  const css = `.ripple-button { position: relative; overflow: hidden; min-height: 44px; padding: 12px 24px; border: 0; border-radius: 6px; background: #175bc5; color: white; font: 14px system-ui; cursor: pointer; }
.ripple-button:focus-visible { outline: 2px solid #175bc5; outline-offset: 4px; }
.ripple { position: absolute; border-radius: 50%; background: rgb(255 255 255 / .35); pointer-events: none; animation: ripple-out 420ms cubic-bezier(0,0,.2,1) forwards; }
@keyframes ripple-out { from { transform: scale(0); opacity: 1; } to { transform: scale(1); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ripple { display: none; } .ripple-button:active { background: #124a9f; } }`;
  const script = `const button = document.querySelector('.ripple-button');
function ripple(x,y) {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const size = Math.hypot(button.clientWidth,button.clientHeight)*2;
  const circle = document.createElement('span'); circle.className='ripple'; circle.setAttribute('aria-hidden','true');
  Object.assign(circle.style,{width:size+'px',height:size+'px',left:(x-size/2)+'px',top:(y-size/2)+'px'});
  circle.addEventListener('animationend',()=>circle.remove(),{once:true});button.append(circle);
}
button.addEventListener('pointerdown', event=>{const rect=button.getBoundingClientRect();ripple(event.clientX-rect.left,event.clientY-rect.top);});
button.addEventListener('click', event=>{if(event.detail===0)ripple(button.clientWidth/2,button.clientHeight/2);});`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\n" : ''}
export function RippleButton({ onPress }: { onPress: () => void }) {
  const [ripples,setRipples]=useState<{id:number;x:number;y:number;size:number}[]>([]);
  const nextId=useRef(0);const reduced=useReducedMotion();
  function add(button:HTMLElement,x:number,y:number) {
    if(reduced)return;
    const size=Math.hypot(button.clientWidth,button.clientHeight)*2;
    setRipples(previous=>[...previous.slice(-3),{id:++nextId.current,x,y,size}]);
  }
  return <${tag} type="button" style={{position:'relative',overflow:'hidden',minHeight:44,padding:'12px 24px',borderRadius:6,background:'#175bc5',color:'white'}}
    onPointerDown={event=>{const r=event.currentTarget.getBoundingClientRect();add(event.currentTarget,event.clientX-r.left,event.clientY-r.top);}}
    onClick={event=>{if(event.detail===0)add(event.currentTarget,event.currentTarget.clientWidth/2,event.currentTarget.clientHeight/2);onPress();}}>
    Continue
    {ripples.map(ripple=><motion.span key={ripple.id} aria-hidden="true" initial={{scale:0,opacity:.35}} animate={{scale:1,opacity:0}} transition={{duration:.42,ease:[0,0,.2,1]}}
      onAnimationComplete={()=>setRipples(previous=>previous.filter(item=>item.id!==ripple.id))}
      style={{position:'absolute',pointerEvents:'none',borderRadius:'50%',background:'white',width:ripple.size,height:ripple.size,left:ripple.x-ripple.size/2,top:ripple.y-ripple.size/2}} />)}
  </${tag}>;
}`;
  };
  return {
    'html-css': htmlExample(
      '<button class="ripple-button" type="button">Continue</button>',
      css,
      script,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function RippleButton({onPress}:{onPress:()=>void}) {
  const [size,setSize]=useState({width:160,height:44});
  const progress=useSharedValue(1);const x=useSharedValue(0);const y=useSharedValue(0);const reduced=useReducedMotion();
  const diameter=Math.hypot(size.width,size.height)*2;
  const style=useAnimatedStyle(()=>({left:x.value-diameter/2,top:y.value-diameter/2,opacity:(1-progress.value)*.35,transform:[{scale:progress.value}]}));
  return <Pressable accessibilityRole="button" onPress={onPress} onLayout={event=>setSize(event.nativeEvent.layout)} onPressIn={event=>{
    if(reduced)return;x.value=event.nativeEvent.locationX;y.value=event.nativeEvent.locationY;progress.value=0;
    progress.value=withTiming(1,{duration:420,easing:Easing.bezier(0,0,.2,1)});
  }} style={{position:'relative',overflow:'hidden',minHeight:44,paddingVertical:12,paddingHorizontal:24,borderRadius:6,backgroundColor:'#175bc5',alignItems:'center'}}>
    <Text style={{color:'white'}}>Continue</Text>
    <Animated.View pointerEvents="none" style={[{position:'absolute',width:diameter,height:diameter,borderRadius:diameter/2,backgroundColor:'white'},style]} />
  </Pressable>;
}`,
  };
}
