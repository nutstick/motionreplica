import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

export const toastCss = `.signal-demo { --toast-bg:var(--stage-bg,var(--bg,#f8f9fb));--toast-ink:var(--stage-ink,var(--ink,#252b34));--toast-muted:var(--stage-muted,var(--muted,#667080));--toast-line:var(--stage-grid,var(--line,#dce1e8));--toast-accent:var(--stage-link,var(--brand-deep,#175bc5));position:relative;width:320px;max-width:100%;height:146px;padding-top:8px;color:var(--toast-ink);font:14px/1.5 system-ui,sans-serif;text-align:center; }
.publish-button { display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:0 16px;border:1px solid var(--toast-line);border-radius:8px;background:var(--toast-ink);color:var(--toast-bg);font:500 13px system-ui,sans-serif;cursor:pointer; }
.publish-button svg { width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round; }
.publish-button:hover { opacity:.88; }
.publish-button:focus-visible { outline:2px solid var(--toast-accent);outline-offset:4px; }
.signal-toast { position:absolute;bottom:0;left:0;right:0;display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--toast-line);border-radius:12px;background:color-mix(in srgb,var(--toast-bg),var(--toast-ink) 3%);color:var(--toast-ink);box-shadow:0 4px 16px #00000008;text-align:left; }
.signal-toast[hidden] { display:none; }
.toast-check { display:grid;place-items:center;flex:none;width:32px;height:32px;border:1px solid color-mix(in srgb,var(--toast-accent) 30%,transparent);border-radius:50%;color:var(--toast-accent);background:color-mix(in srgb,var(--toast-accent) 8%,transparent); }
.toast-check svg { width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round; }
.signal-toast strong { display:block;font-size:13px;font-weight:600; }
.signal-toast small { display:block;margin-top:2px;font-size:11px;color:var(--toast-muted); }
.signal-toast.is-running { animation:signal-toast 2400ms linear both; }
@keyframes signal-toast {
  0% { opacity:0;transform:translateY(16px);animation-timing-function:cubic-bezier(.22,1,.36,1); }
  8.3333% { opacity:1;transform:translateY(0);animation-timing-function:linear; }
  83.3333% { opacity:1;transform:translateY(0);animation-timing-function:cubic-bezier(.4,0,1,1); }
  100% { opacity:0;transform:translateY(12px); }
}
@media(prefers-color-scheme:dark) { .signal-demo { --toast-bg:var(--stage-bg,var(--bg,#101317));--toast-ink:var(--stage-ink,var(--ink,#eef0f3));--toast-muted:var(--stage-muted,var(--muted,#a8b1be));--toast-line:var(--stage-grid,var(--line,#353d49));--toast-accent:var(--stage-link,var(--brand-deep,#94bfff)); } }
@media(prefers-reduced-motion:reduce) { .signal-toast.is-running { animation:signal-toast-reduced 2400ms steps(1,end) both; } @keyframes signal-toast-reduced { 0%,99.99% { opacity:1;transform:none; } 100% { opacity:0;transform:none; } } }`;

const publishIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 13V3m-4 4 4-4 4 4M4 12v5h12v-5"/></svg>';
const checkIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7"/></svg>';
export function toastCode(): Record<CodeTarget, string> {
  const react = `'use client';
import {useEffect,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
const times=[0,1/12,5/6,1];
const ease:import('motion/react').Easing[]=[[.22,1,.36,1],'linear',[.4,0,1,1]];
export function SignalToast(){
 const [run,setRun]=useState(0);const reduced=useReducedMotion();
 useEffect(()=>{if(!run||!reduced)return;const timer=setTimeout(()=>setRun(0),2400);return()=>clearTimeout(timer);},[run,reduced]);
 return <div className="signal-demo">
  <style>{${JSON.stringify(toastCss)}}</style>
  <button className="publish-button" type="button" onClick={()=>setRun(value=>value+1)}>${publishIcon}Publish project</button>
  {run>0&&<motion.div className="signal-toast" key={run} role="status" aria-live="polite" aria-atomic="true"
   initial={reduced?false:{y:16,opacity:0}} animate={reduced?{y:0,opacity:1}:{y:[16,0,0,12],opacity:[0,1,1,0]}}
   transition={reduced?{duration:0}:{duration:2.4,times,ease}}
   onAnimationComplete={()=>{if(!reduced)setRun(0);}}>
   <span className="toast-check" aria-hidden="true">${checkIcon}</span><span><strong>Project is live</strong><small>Your changes are ready to share.</small></span>
  </motion.div>}
 </div>;
}`;
  return {
    'html-css': htmlExample(`<div class="signal-demo"><button class="publish-button" id="publish" type="button">${publishIcon}Publish project</button><div class="signal-toast" role="status" aria-live="polite" aria-atomic="true" hidden><span class="toast-check" aria-hidden="true">${checkIcon}</span><span><strong>Project is live</strong><small>Your changes are ready to share.</small></span></div></div>`, toastCss,
`const trigger=document.querySelector('#publish');const toast=document.querySelector('.signal-toast');
trigger.addEventListener('click',()=>{toast.classList.remove('is-running');toast.hidden=false;void toast.offsetWidth;toast.classList.add('is-running');});
toast.addEventListener('animationend',event=>{if(event.target!==toast)return;toast.hidden=true;toast.classList.remove('is-running');});`),
    scss: toastCss,
    shadcn: react,
    'react-motion': react,
    'react-native': `import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';

export function SignalToast() {
  const progress = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const style = useAnimatedStyle(() => ({ opacity: progress.value, transform: [{ translateY: (1 - progress.value) * 24 }] }));

  const show = () => {
    if (reduceMotion) { progress.value = 1; return; }
    progress.value = 0;
    progress.value = withSequence(
      withTiming(1, { duration: 200, easing: Easing.bezier(.22, 1, .36, 1) }),
      withDelay(1800, withTiming(1, { duration: 0 })),
      withTiming(0, { duration: 400, easing: Easing.bezier(.22, 1, .36, 1) })
    );
  };

  return <View>
    <Pressable accessibilityRole="button" onPress={show}><Text>Publish project</Text></Pressable>
    <Animated.View accessibilityLiveRegion="polite" style={style}>
      <Text>Project is live</Text><Text>Ready to share</Text>
    </Animated.View>
  </View>;
}`,
  };
}
