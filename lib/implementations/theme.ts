import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

import { sunRays as rays } from '../feedback-shapes';
export function themeCode(): Record<CodeTarget, string> {
  const css = `.theme-demo { display:inline-flex; padding:24px; border-radius:8px; background:#f4f6f9; color:#20252d; transition:background 360ms ease-out,color 360ms ease-out; }
.theme-demo[data-dark='true'] { background:#19222f; color:#f4f6f9; }
.theme-control { display:grid; place-items:center; width:44px; height:44px; padding:10px; border:0; border-radius:6px; background:transparent; color:inherit; cursor:pointer; }
.theme-control svg { width:24px; height:24px; }
.theme-rays { transform-origin:12px 12px; transition:transform 160ms ease-out,opacity 160ms ease-out; }
.theme-cutout { transition:transform 300ms cubic-bezier(.32,.72,0,1); }
.theme-control[aria-pressed='true'] .theme-rays { transform:scale(.6) rotate(45deg); opacity:0; }
.theme-control[aria-pressed='true'] .theme-cutout { transform:translate(-7px,7px); }
.theme-control:focus-visible { outline:2px solid currentColor; outline-offset:4px; }
@media(prefers-reduced-motion:reduce) { .theme-demo,.theme-rays,.theme-cutout { transition:none; } }`;
  const markup = `<div class="theme-demo" data-dark="false"><button class="theme-control" type="button" aria-label="Dark appearance" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">
  <defs><mask id="moon-cutout" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="white"/><circle class="theme-cutout" cx="24" cy="0" r="5" fill="black"/></mask></defs>
  <circle cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-cutout)"/><path class="theme-rays" d="${rays}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
</svg></button></div>`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import {useId,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
${shadcn ? "import {Button} from '@/components/ui/button';\n" : ''}
export function ThemeControl() {
  const [dark,setDark]=useState(false);const id=useId();const reduced=useReducedMotion();
  return <motion.div animate={{backgroundColor:dark?'#19222f':'#f4f6f9',color:dark?'#f4f6f9':'#20252d'}} transition={{duration:reduced?0:.36}} style={{display:'inline-flex',padding:24,borderRadius:8}}>
    <${tag}${shadcn ? ' variant="ghost" size="icon"' : ''} type="button" aria-label="Dark appearance" aria-pressed={dark} onClick={()=>setDark(value=>!value)} style={{width:44,height:44,padding:10,color:'inherit'}}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <defs><mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="white"/><motion.circle initial={false} animate={{cx:dark?17:24,cy:dark?7:0}} transition={{duration:reduced?0:.3,ease:[.32,.72,0,1]}} r="5" fill="black"/></mask></defs>
        <circle cx="12" cy="12" r="5" fill="currentColor" mask={'url(#'+id+')'}/>
        <motion.path d="${rays}" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" animate={{opacity:dark?0:1,scale:dark?.6:1,rotate:dark?45:0}} transition={{duration:reduced?0:.16}} style={{transformOrigin:'12px 12px'}}/>
      </svg>
    </${tag}>
  </motion.div>;
}`;
  };
  return {
    'html-css': htmlExample(
      markup,
      css,
      `const button=document.querySelector('.theme-control');
button.addEventListener('click',()=>{const dark=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(dark));document.querySelector('.theme-demo').dataset.dark=String(dark);});`,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `// Requires react-native-svg alongside react-native-reanimated.
import {useId,useState} from 'react';
import {Pressable} from 'react-native';
import Svg,{Circle,Defs,Mask,Path,Rect} from 'react-native-svg';
import Animated,{Easing,interpolateColor,useAnimatedProps,useAnimatedStyle,useReducedMotion,useSharedValue,withTiming} from 'react-native-reanimated';

const AnimatedCircle=Animated.createAnimatedComponent(Circle);
const AnimatedPath=Animated.createAnimatedComponent(Path);
export function ThemeControl() {
  const [dark,setDark]=useState(false);const id=useId();const reduced=useReducedMotion();const progress=useSharedValue(0);
  const surface=useAnimatedStyle(()=>({backgroundColor:interpolateColor(progress.value,[0,1],['#f4f6f9','#19222f'])}));
  const cutout=useAnimatedProps(()=>({cx:24-7*progress.value,cy:7*progress.value}));
  const ray=useAnimatedProps(()=>({opacity:1-progress.value}));
  function toggle(){setDark(!dark);progress.value=withTiming(dark?0:1,{duration:reduced?0:360,easing:Easing.bezier(.32,.72,0,1)});}
  return <Animated.View style={[{alignSelf:'flex-start',padding:24,borderRadius:8},surface]}>
    <Pressable accessibilityRole="button" accessibilityLabel="Dark appearance" accessibilityState={{selected:dark}} onPress={toggle} style={{width:44,height:44,padding:10}}>
      <Svg viewBox="0 0 24 24" width={24} height={24} accessible={false}>
        <Defs><Mask id={id} x={0} y={0} width={24} height={24} maskUnits="userSpaceOnUse"><Rect width={24} height={24} fill="white"/><AnimatedCircle animatedProps={cutout} r={5} fill="black"/></Mask></Defs>
        <Circle cx={12} cy={12} r={5} fill={dark?'#f4f6f9':'#20252d'} mask={'url(#'+id+')'}/>
        <AnimatedPath animatedProps={ray} d="${rays}" fill="none" stroke={dark?'#f4f6f9':'#20252d'} strokeWidth={1.6}/>
      </Svg>
    </Pressable>
  </Animated.View>;
}`,
  };
}
